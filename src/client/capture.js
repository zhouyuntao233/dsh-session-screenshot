import { domToCanvas } from 'modern-screenshot'
import { computeRenderScale } from './render-policy.js'
import { CAPTURE_STYLE_PROPERTIES } from './style-properties.js'

/** A failure with a stable code that the dialog can localize. */
export class CaptureError extends Error {
  /**
   * @param code One of noSession, noChat, history, tooLong, or capture.
   * @param message Optional developer-facing explanation.
   * @param cause Optional underlying failure.
   */
  constructor(code, message, cause) {
    super(message ?? code, cause === undefined ? undefined : { cause })
    this.name = 'CaptureError'
    this.code = code
  }
}

function abortError(signal) {
  if (signal?.reason instanceof Error) return signal.reason
  try {
    return new DOMException('The operation was aborted.', 'AbortError')
  } catch {
    const error = new Error('The operation was aborted.')
    error.name = 'AbortError'
    return error
  }
}

function throwIfAborted(signal) {
  if (signal?.aborted) throw abortError(signal)
}

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(abortError(signal))
      return
    }
    const onAbort = () => {
      clearTimeout(timer)
      reject(abortError(signal))
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

function abortable(promise, signal) {
  if (signal?.aborted) return Promise.reject(abortError(signal))
  return new Promise((resolve, reject) => {
    const onAbort = () => { reject(abortError(signal)) }
    signal?.addEventListener('abort', onAbort, { once: true })
    Promise.resolve(promise).then(
      (value) => {
        signal?.removeEventListener('abort', onAbort)
        resolve(value)
      },
      (error) => {
        signal?.removeEventListener('abort', onAbort)
        reject(error)
      },
    )
  })
}

async function waitUntil(predicate, signal, timeoutMs, intervalMs = 50) {
  const startedAt = Date.now()
  while (!predicate()) {
    throwIfAborted(signal)
    if (Date.now() - startedAt >= timeoutMs) return false
    await delay(intervalMs, signal)
  }
  return true
}

function findConversationRoot(content, doc) {
  const candidate = content.closest('[data-phase="active"]') ?? content.closest('[data-phase]')
  if (candidate !== null && candidate.contains(content) && candidate.querySelector('header[data-window-drag]') !== null) {
    return candidate
  }
  let node = content.parentElement
  while (node !== null && node !== doc.body) {
    if (node.querySelector?.('header[data-window-drag]') !== null) return node
    node = node.parentElement
  }
  return content
}

/**
 * Find the main Chat scrollport that belongs to one Session.
 * The Session id on `data-conversation-session` avoids picking up an embedded
 * side conversation that may be mounted at the same time.
 * @param sessionId The captured Session identity.
 * @param doc Document to search.
 * @returns Layout elements, or null when the Session's main content is absent.
 */
export function findChatView(sessionId, doc = globalThis.document) {
  if (!doc) return null
  const contents = doc.querySelectorAll('[data-conversation-content][data-conversation-variant="main"]')
  let content = null
  for (const candidate of contents) {
    if (candidate.getAttribute('data-conversation-session') === String(sessionId)) {
      content = candidate
      break
    }
  }
  if (content === null) return null
  const scroller = content.querySelector('[data-conversation-scroll]')
  return {
    content,
    scroller,
    flow: scroller?.querySelector('[data-chat-flow]') ?? null,
    root: findConversationRoot(content, doc),
  }
}

async function waitForChatView(sessionId, session, signal, doc) {
  const startedAt = Date.now()
  let contentSeenAt = 0
  for (;;) {
    throwIfAborted(signal)
    const snapshot = session.getSnapshot()
    const view = findChatView(sessionId, doc)
    if (view?.flow && view.scroller) return view
    if (snapshot.openState === 'error') throw new CaptureError('noSession')

    if (view?.content && snapshot.openState === 'open') {
      if (contentSeenAt === 0) contentSeenAt = Date.now()
      if (Date.now() - contentSeenAt > 3500) throw new CaptureError('noChat')
    } else {
      contentSeenAt = 0
    }

    if (Date.now() - startedAt > 20_000) {
      throw new CaptureError(view?.content ? 'noChat' : 'noSession')
    }
    await delay(50, signal)
  }
}

/**
 * Page the Session event window back until no older messages remain.
 * A page that fails is retried once; a still-missing page aborts the screenshot
 * instead of returning a partial "full" image.
 * @param session SessionFace with loadOlder/getSnapshot.
 * @param options Abort signal and loaded-page callback.
 * @returns Number of older pages loaded.
 */
export async function loadAllHistory(session, { signal, onPages } = {}) {
  let pages = 0
  let consecutiveErrors = 0

  for (let round = 0; round < 5000; round += 1) {
    throwIfAborted(signal)
    let snapshot = session.getSnapshot()

    if (snapshot.openState === 'error') throw new CaptureError('noSession')
    if (snapshot.openState === 'cold' || snapshot.openState === 'loading') {
      const settled = await waitUntil(() => {
        const state = session.getSnapshot()
        return state.openState !== 'cold' && state.openState !== 'loading'
      }, signal, 20_000)
      if (!settled) throw new CaptureError('history')
      snapshot = session.getSnapshot()
      if (snapshot.openState === 'error') throw new CaptureError('noSession')
    }

    if (!snapshot.hasMore) return pages
    if (snapshot.loadingOlder) {
      const settled = await waitUntil(() => {
        const state = session.getSnapshot()
        return !state.loadingOlder || state.openState === 'error'
      }, signal, 30_000)
      if (!settled) throw new CaptureError('history')
      continue
    }
    if (snapshot.historyLoadStatus === 'pendingConsumption') {
      session.consumeOlder()
      await delay(0, signal)
      continue
    }

    try {
      await abortable(session.loadOlder(), signal)
    } catch (error) {
      if (signal?.aborted) throw abortError(signal)
      if (++consecutiveErrors > 1) throw new CaptureError('history', undefined, error)
      await delay(120, signal)
      continue
    }
    throwIfAborted(signal)

    pages += 1
    onPages?.(pages)
    const after = session.getSnapshot()
    if (after.openState === 'error') throw new CaptureError('noSession')
    if (after.historyLoadStatus === 'error') {
      if (++consecutiveErrors > 1) throw new CaptureError('history')
      await delay(120, signal)
      continue
    }

    consecutiveErrors = 0
    if (after.hasMore) {
      await delay(0, signal)
      continue
    }
    return pages
  }

  throw new CaptureError('history')
}

async function waitForLayoutSettled(session, sessionId, signal, doc) {
  let lastView = null
  let lastSignature = ''
  let stable = 0

  for (let attempt = 0; attempt < 400; attempt += 1) {
    throwIfAborted(signal)
    const view = findChatView(sessionId, doc)
    if (view?.flow && view.scroller) {
      lastView = view
      const state = session.getSnapshot()
      const signature = `${view.scroller.scrollHeight}:${view.flow.childElementCount}:${state.historyLoadStatus}:${state.hasMore}`
      if (state.historyLoadStatus !== 'loading' && signature === lastSignature) stable += 1
      else stable = 0
      lastSignature = signature
      if (stable >= 4) return view
    } else {
      stable = 0
    }
    await delay(32, signal)
  }

  if (lastView?.flow && lastView.scroller) return lastView
  throw new CaptureError('noChat')
}

function transparentColor(value) {
  const compact = String(value ?? '').replace(/\s+/gu, '').toLowerCase()
  return compact === ''
    || compact === 'transparent'
    || compact === 'rgba(0,0,0,0)'
    || compact === 'color(srgb000/0)'
}

function detectBackground(root) {
  let node = root
  while (node && node.nodeType === 1) {
    const color = getComputedStyle(node).backgroundColor
    if (!transparentColor(color)) return color
    node = node.parentElement
  }
  const view = root.ownerDocument?.defaultView
  const bodyColor = view ? getComputedStyle(root.ownerDocument.body).backgroundColor : ''
  if (!transparentColor(bodyColor)) return bodyColor
  return view?.matchMedia?.('(prefers-color-scheme: dark)').matches ? '#171717' : '#ffffff'
}

function queryOrSelf(root, selector) {
  if (root.nodeType === 1 && root.matches(selector)) return root
  return root.querySelector(selector)
}

function getComposerHeight(scroller) {
  const composer = scroller.querySelector('[data-composer-seat]')
  if (!composer) return 0
  const rect = composer.getBoundingClientRect()
  return rect.height > 0 ? Math.ceil(rect.height) : 0
}

/**
 * Direct children of the ChatView frame other than the transcript itself are
 * floating app chrome: the turn rail, Session aside, and back-to-bottom slot.
 * They must not leak into the share image. `data-chat-aside` is the stable
 * anchor that locates the frame without relying on hashed CSS class names.
 * @param view Result of findChatView.
 * @returns Original nodes to exclude from the cloned tree (empty if not found).
 */
function findChatChrome(view) {
  let node = view.flow?.parentElement
  while (node && node !== view.root && node !== view.content) {
    let hasAside = false
    for (const child of node.children) {
      if (child.hasAttribute?.('data-chat-aside')) {
        hasAside = true
        break
      }
    }
    if (hasAside) {
      let transcript = view.flow
      while (transcript.parentElement && transcript.parentElement !== node) {
        transcript = transcript.parentElement
      }
      if (transcript.parentElement !== node) return new Set()
      const chrome = new Set()
      for (const child of node.children) {
        if (child !== transcript) chrome.add(child)
      }
      return chrome
    }
    node = node.parentElement
  }
  return new Set()
}

/**
 * Measure the transcript only: the Session header, tabs, and composer are not
 * part of the image. The composer's occupied height is removed from the
 * scrollport's full content height so no private draft area is rendered.
 * @param view Result of findChatView.
 * @returns CSS-pixel dimensions for the conversation transcript.
 */
export function measureConversation(view) {
  const { content, scroller } = view
  const contentRect = content.getBoundingClientRect()
  if (!(contentRect.width > 0) || !(scroller.clientHeight > 0)) throw new CaptureError('capture')
  const composerHeight = getComposerHeight(scroller)
  const contentHeight = Math.max(1, Math.ceil(scroller.scrollHeight - composerHeight))
  return {
    width: Math.max(1, Math.ceil(contentRect.width)),
    height: contentHeight,
    contentHeight,
    composerHeight,
  }
}

async function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob)
        else reject(new Error('The browser returned an empty PNG.'))
      }, 'image/png')
    } catch (error) {
      reject(error)
    }
  })
}

/**
 * Chromium leaves off-screen `loading="lazy"` images incomplete. The screenshot
 * library waits for every `<img>`, however, so an off-screen lazy screenshot in
 * the transcript makes it sit on its 30-second timeout. Temporarily request
 * those images eagerly, wait for them to settle, then restore the attribute.
 * @param target The transcript root.
 * @param signal Capture abort signal.
 */
async function prepareLazyImages(target, signal) {
  const images = [...target.querySelectorAll('img')].filter(image => !image.complete)
  if (images.length === 0) return
  const restore = []
  for (const image of images) {
    if (image.loading === 'lazy') {
      const previous = image.getAttribute('loading')
      image.loading = 'eager'
      restore.push(() => {
        if (previous === null) image.removeAttribute('loading')
        else image.setAttribute('loading', previous)
      })
    }
  }
  try {
    await waitUntil(() => images.every(image => image.complete), signal, 5000, 50)
  } finally {
    for (const undo of restore) undo()
  }
}

async function renderConversation(view, measured, { signal, scale, onProgress }) {
  // Capture the scrollable conversation body, not the surrounding
  // ConversationMainPanel: the red-boxed title row, mode badge, view tabs, and
  // header actions live outside `[data-conversation-content]`.
  const target = view.content
  const background = detectBackground(target)
  const chrome = findChatChrome(view)
  const options = {
    width: measured.width,
    height: measured.height,
    scale,
    type: 'image/png',
    backgroundColor: background,
    includeStyleProperties: CAPTURE_STYLE_PROPERTIES,
    timeout: 30_000,
    progress: (current, total) => {
      if (!signal?.aborted) onProgress?.(current, total)
    },
    fetch: {
      requestInit: {
        cache: 'force-cache',
        credentials: 'include',
      },
    },
    // The composer often holds a private draft and is not part of the
    // conversation, so remove it from the cloned tree (its height was already
    // subtracted from the measured output height). Remove in-conversation
    // floating chrome as well; the measured height is unaffected by those
    // absolutely positioned layers.
    filter: (node) => {
      if (node?.nodeType !== 1) return true
      // Folded process details use `hidden="until-found"` with
      // content-visibility:hidden. They are not painted in the live view, but
      // still make up the vast majority of a long transcript's DOM nodes.
      // Skip their complete subtrees instead of cloning dead weight.
      if (node.hidden) return false
      if (chrome.has(node)) return false
      return !node.matches('[data-composer-seat]')
    },
    // The allowlist keeps the clone cheap. As defense in depth, drop inherited
    // `--dsw-*` custom properties if a browser still exposes them on a clone:
    // they are already resolved into the ordinary properties below and can add
    // up to hundreds of megabytes in a long conversation.
    onCloneEachNode: (clone) => {
      if (clone?.nodeType !== 1 || !clone.style) return
      for (let index = clone.style.length - 1; index >= 0; index -= 1) {
        const property = clone.style.item(index)
        if (property.startsWith('--')) clone.style.removeProperty(property)
      }
      // DSH renders inline <code> as an auto-sized inline-flex box. The clone
      // receives the browser's sub-pixel used width as an explicit pixel value;
      // that rounded width can be a fraction of a pixel too narrow, making the
      // last character wrap onto its own line. Let the clone resolve auto width
      // from its own text instead (fenced code inside <pre> keeps its width).
      if (clone.matches('code') && !clone.closest('pre')) {
        clone.style.removeProperty('width')
        clone.style.removeProperty('inline-size')
      }
      // `.tableScroll` is a horizontal scroller (overflow-x:auto implies
      // overflow-y:auto). Copying its used height as a fixed height lets a
      // sub-pixel difference in the clone produce a vertical scrollbar, which
      // in turn steals 15px from clientWidth and clips otherwise-fitting table
      // columns. Let the wrapper take its content height again.
      if (clone.matches('[class*="tableScroll"]')) {
        clone.style.setProperty('height', 'auto', 'important')
        // Computed table-cell widths are the result of the live table layout,
        // not constraints. Setting them back on the clone changes the column
        // distribution (for example 190px -> 235px) and adds wrapped lines,
        // making the cloned table taller than the one we measured. Resolve
        // the columns again from the wrapper's own width. This has to happen
        // here because a child's clone callback runs before it is appended,
        // so `closest()` cannot see the scroll wrapper there.
        const table = clone.querySelector('table')
        if (table) {
          for (const cell of table.querySelectorAll('th, td')) {
            cell.style.removeProperty('width')
            cell.style.removeProperty('inline-size')
          }
          table.style.removeProperty('width')
          table.style.removeProperty('inline-size')
          if (String(clone.className).includes('tableFill')) {
            table.style.setProperty('width', '100%', 'important')
          }
        }
      }
    },
    onCloneNode: (clone) => {
      const body = queryOrSelf(clone, '[data-conversation-content][data-conversation-variant="main"]')
        ?? queryOrSelf(clone, '[data-conversation-content]')
      if (body) {
        body.style.setProperty('height', `${measured.contentHeight}px`, 'important')
        body.style.setProperty('min-height', '0', 'important')
        body.style.setProperty('flex', '0 0 auto', 'important')
        body.style.setProperty('overflow', 'visible', 'important')
      }
      const scroller = queryOrSelf(clone, '[data-conversation-scroll]')
      if (scroller) {
        // The original scrollport only exposes one viewport of its children.
        // Give the clone the whole content height so the SVG renderer really
        // paints every message instead of only the visible slice.
        scroller.style.setProperty('height', `${measured.contentHeight}px`, 'important')
        scroller.style.setProperty('min-height', '0', 'important')
        scroller.style.setProperty('flex', '0 0 auto', 'important')
        scroller.style.setProperty('overflow-x', 'visible', 'important')
        scroller.style.setProperty('overflow-y', 'visible', 'important')
      }
    },
  }

  let canvas
  try {
    canvas = await domToCanvas(target, options)
  } catch (error) {
    if (signal?.aborted) throw abortError(signal)
    throw new CaptureError('capture', undefined, error)
  }
  throwIfAborted(signal)
  if (!canvas || canvas.width < 1 || canvas.height < 1) throw new CaptureError('capture')

  let blob
  try {
    blob = await canvasToBlob(canvas)
  } catch (error) {
    if (signal?.aborted) throw abortError(signal)
    throw new CaptureError('capture', undefined, error)
  }
  throwIfAborted(signal)

  return {
    blob,
    pixelWidth: canvas.width,
    pixelHeight: canvas.height,
    scale,
  }
}

/**
 * Load all history, measure and render one full-session PNG.
 * @param options Capture inputs and progress callbacks.
 * @returns PNG blob, pixel dimensions, and loaded-page count.
 */
export async function captureConversation({
  sessionId,
  session,
  signal,
  onPages,
  onRenderStart,
  onRenderProgress,
}) {
  const doc = globalThis.document
  await waitForChatView(sessionId, session, signal, doc)

  let pages = await loadAllHistory(session, { signal, onPages })
  let view = await waitForLayoutSettled(session, sessionId, signal, doc)

  // A live Session can briefly report another page while the first pass was
  // settling. Fold it in rather than taking an incomplete image.
  if (session.getSnapshot().hasMore) {
    pages += await loadAllHistory(session, { signal, onPages })
    view = await waitForLayoutSettled(session, sessionId, signal, doc)
  }
  if (session.getSnapshot().hasMore) throw new CaptureError('history')

  await prepareLazyImages(view.content, signal)
  // Image loads can change line layout; settle before measuring.
  view = await waitForLayoutSettled(session, sessionId, signal, doc)

  const measured = measureConversation(view)
  const scale = computeRenderScale(measured.width, measured.height, globalThis.devicePixelRatio ?? 1)
  if (scale === null) throw new CaptureError('tooLong')

  onRenderStart?.({ width: measured.width, height: measured.height, scale })
  const rendered = await renderConversation(view, measured, {
    signal,
    scale,
    onProgress: onRenderProgress,
  })

  return {
    ...rendered,
    pages,
    cssWidth: measured.width,
    cssHeight: measured.height,
  }
}
