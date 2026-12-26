import { CaptureError, captureConversation, findChatView } from './capture.js'
import { NS, en, zh } from './locales.js'
import { formatScreenshotFilename } from './render-policy.js'
import { STYLES } from './styles.js'

/** Create the browser half without importing any DSH Client package as a value. */
export function createClient(require) {
  const React = require('react')
  const { useEffect, useId, useRef, useSyncExternalStore } = React

  const ERROR_KEYS = {
    noSession: 'dialog.error.noSession',
    noChat: 'dialog.error.noChat',
    history: 'dialog.error.history',
    tooLong: 'dialog.error.tooLong',
    capture: 'dialog.error.capture',
  }

  function createStore(initial) {
    let state = initial
    const listeners = new Set()
    return {
      getSnapshot: () => state,
      subscribe(listener) {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      },
      update(updater) {
        const next = typeof updater === 'function' ? updater(state) : { ...state, ...updater }
        if (next === state) return
        state = next
        for (const listener of [...listeners]) listener()
      },
    }
  }

  function initialDialogState() {
    return {
      open: false,
      sessionId: '',
      title: '',
      phase: 'idle',
      pages: 0,
      progressCurrent: 0,
      progressTotal: 0,
      width: 0,
      height: 0,
      imageUrl: '',
      errorKey: '',
      noticeKey: '',
      noticeTone: '',
      busyAction: '',
      shareSupported: false,
    }
  }

  /**
   * @param sessionId Session whose main Chat view should be captured.
   */
  function createController(ctx, t) {
    const store = createStore(initialDialogState())
    let runNumber = 0
    let activeController = null
    let disposed = false
    let imageBlob = null
    let imageName = ''
    let objectUrl = ''
    let returnFocus = null

    function getTitle(sessionId) {
      try {
        const summary = ctx.sessions.list?.getSnapshot?.()?.byId?.[sessionId]
        if (summary && typeof summary.displayTitle === 'string' && summary.displayTitle.trim() !== '') {
          return summary.displayTitle.trim()
        }
      } catch {
        // The Session identity is still a useful dialog subtitle and filename fallback.
      }
      return String(sessionId)
    }

    function releaseImage() {
      if (objectUrl !== '') {
        try { URL.revokeObjectURL(objectUrl) } catch { /* the URL is already gone */ }
      }
      objectUrl = ''
      imageBlob = null
      imageName = ''
    }

    function rememberFocusTarget(sessionId) {
      try {
        const view = findChatView(sessionId)
        const header = view?.root?.querySelector('header[data-window-drag]')
        const trigger = header?.querySelector('[data-context-menu-trigger]')
          ?? view?.root?.querySelector('[data-context-menu-trigger]')
        returnFocus = trigger instanceof HTMLElement ? trigger : null
      } catch {
        returnFocus = null
      }
    }

    function restoreFocus() {
      const target = returnFocus
      returnFocus = null
      if (target instanceof HTMLElement && target.isConnected) target.focus({ preventScroll: true })
    }

    async function execute(token, sessionId, signal, title) {
      try {
        const binding = ctx.sessions.binding(sessionId)
        if (!binding) throw new CaptureError('noSession')

        const rendered = await captureConversation({
          sessionId,
          session: binding.session,
          signal,
          onPages(pages) {
            if (token !== runNumber || disposed) return
            store.update(state => state.open ? { ...state, pages } : state)
          },
          onRenderStart() {
            if (token !== runNumber || disposed) return
            store.update(state => state.open
              ? { ...state, phase: 'rendering', progressCurrent: 0, progressTotal: 0 }
              : state)
          },
          onRenderProgress(current, total) {
            if (token !== runNumber || disposed) return
            store.update((state) => {
              if (!state.open || (state.progressCurrent === current && state.progressTotal === total)) return state
              return { ...state, progressCurrent: current, progressTotal: total }
            })
          },
        })
        if (token !== runNumber || disposed || signal.aborted) return

        releaseImage()
        objectUrl = URL.createObjectURL(rendered.blob)
        imageBlob = rendered.blob
        imageName = formatScreenshotFilename(title, sessionId, new Date())
        const shareSupported = shareSupportedFor(imageBlob, imageName)

        store.update((state) => {
          if (!state.open) return state
          return {
            ...state,
            phase: 'ready',
            imageUrl: objectUrl,
            width: rendered.pixelWidth,
            height: rendered.pixelHeight,
            pages: rendered.pages,
            progressCurrent: 0,
            progressTotal: 0,
            shareSupported,
            busyAction: '',
            noticeKey: '',
            noticeTone: '',
          }
        })
      } catch (error) {
        if (token !== runNumber || disposed || signal.aborted) return
        const code = error instanceof CaptureError && Object.hasOwn(ERROR_KEYS, error.code)
          ? error.code
          : 'capture'
        console.error('[session-screenshot] capture failed', error)
        store.update((state) => {
          if (!state.open) return state
          return {
            ...state,
            phase: 'error',
            errorKey: ERROR_KEYS[code],
            progressCurrent: 0,
            progressTotal: 0,
            busyAction: '',
            noticeKey: '',
            noticeTone: '',
          }
        })
      }
    }

    function begin(sessionId) {
      if (disposed || sessionId === undefined || sessionId === null) return
      const id = String(sessionId)
      const token = ++runNumber
      if (activeController) activeController.abort()
      const controller = new AbortController()
      activeController = controller
      releaseImage()

      const title = getTitle(id)
      // Capture the actual context-menu trigger before the menu closes. The
      // host renders the header More button beside the utilities slot (not
      // inside it), and only it owns the data-context-menu-trigger marker.
      rememberFocusTarget(id)
      store.update(() => ({ ...initialDialogState(), open: true, sessionId: id, title, phase: 'preparing' }))
      void execute(token, id, controller.signal, title)
    }

    function close() {
      runNumber += 1
      if (activeController) {
        activeController.abort()
        activeController = null
      }
      releaseImage()
      store.update(state => state.open ? initialDialogState() : state)
    }

    function dispose() {
      if (disposed) return
      disposed = true
      close()
    }

    function retry() {
      const state = store.getSnapshot()
      if (state.phase !== 'error' || state.sessionId === '') return
      begin(state.sessionId)
    }

    function setNotice(key, tone) {
      store.update(state => state.open ? { ...state, noticeKey: key, noticeTone: tone } : state)
    }

    async function copyImage() {
      const state = store.getSnapshot()
      const blob = imageBlob
      if (state.phase !== 'ready' || !blob || state.busyAction !== '') return
      const token = runNumber
      store.update(current => current.open ? { ...current, busyAction: 'copy', noticeKey: '', noticeTone: '' } : current)
      try {
        if (typeof navigator === 'undefined'
          || typeof navigator.clipboard?.write !== 'function'
          || typeof ClipboardItem === 'undefined') {
          throw new Error('Image clipboard access is unavailable')
        }
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
        if (token !== runNumber) return
        store.update(current => current.open
          ? { ...current, busyAction: '', noticeKey: 'dialog.notice.copied', noticeTone: 'success' }
          : current)
      } catch (error) {
        if (token !== runNumber) return
        console.error('[session-screenshot] copy failed', error)
        store.update(current => current.open
          ? { ...current, busyAction: '', noticeKey: 'dialog.notice.copyFailed', noticeTone: 'error' }
          : current)
      }
    }

    function downloadImage() {
      const state = store.getSnapshot()
      if (state.phase !== 'ready' || !imageBlob || imageName === '') return
      const href = URL.createObjectURL(imageBlob)
      const link = document.createElement('a')
      link.href = href
      link.download = imageName
      link.rel = 'noopener'
      link.style.display = 'none'
      document.body.appendChild(link)
      try {
        link.click()
      } finally {
        link.remove()
        window.setTimeout(() => { URL.revokeObjectURL(href) }, 30_000)
      }
      // The browser's own download UI is the confirmation. Clear any earlier
      // in-dialog notice instead of adding a success message after download.
      setNotice('', '')
    }

    async function shareImage() {
      const state = store.getSnapshot()
      if (state.phase !== 'ready' || !imageBlob || !state.shareSupported || state.busyAction !== '') return
      const token = runNumber
      const blob = imageBlob
      const name = imageName
      const title = state.title
      store.update(current => current.open ? { ...current, busyAction: 'share', noticeKey: '', noticeTone: '' } : current)
      try {
        if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
          throw new Error('System share is unavailable')
        }
        const file = new File([blob], name, { type: 'image/png' })
        if (typeof navigator.canShare === 'function' && !navigator.canShare({ files: [file] })) {
          throw new Error('Image files cannot be shared')
        }
        await navigator.share({ files: [file], title: title || t('dialog.title') })
        if (token !== runNumber) return
        store.update(current => current.open
          ? { ...current, busyAction: '', noticeKey: 'dialog.notice.shareCompleted', noticeTone: 'success' }
          : current)
      } catch (error) {
        if (token !== runNumber) return
        if (error && error.name === 'AbortError') {
          store.update(current => current.open ? { ...current, busyAction: '' } : current)
          return
        }
        console.error('[session-screenshot] share failed', error)
        store.update(current => current.open
          ? { ...current, busyAction: '', noticeKey: 'dialog.notice.shareFailed', noticeTone: 'error' }
          : current)
      }
    }

    return {
      store,
      begin,
      close,
      dispose,
      retry,
      copyImage,
      downloadImage,
      shareImage,
      restoreFocus,
    }
  }

  /** A tiny screenshot-viewfinder glyph matching the host's menu icon stroke weight. */
  function MenuIcon({ size = 16, className }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
        className={className}
        aria-hidden="true"
        focusable="false"
        style={{ display: 'block' }}
      >
        <path d="M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5" />
        <path d="M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5" />
        <path d="M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11" />
        <path d="M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11" />
        <circle cx="8" cy="8" r="3" />
      </svg>
    )
  }

  function CloseIcon() {
    return (
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4"
        strokeLinecap="round" aria-hidden="true" focusable="false">
        <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
      </svg>
    )
  }

  function WarningIcon() {
    return (
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M10 2.5 18.1 17H1.9L10 2.5Z" />
        <path d="M10 7.6v4.2" />
        <circle cx="10" cy="14.4" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  /** Root overlay: progress, generated-image preview, and copy/download/share feedback. */
  function createOverlay(controller) {
    function Overlay({ t: translate }) {
      const state = useSyncExternalStore(controller.store.subscribe, controller.store.getSnapshot)
      const dialogRef = useRef(null)
      const wasOpen = useRef(false)
      const titleId = useId()

      const isBusy = state.phase === 'preparing' || state.phase === 'rendering'
      const isReady = state.phase === 'ready'
      const isError = state.phase === 'error'

      // Focus moves into the dialog, then back to the header's More button after
      // the dialog closes. Re-check after phase changes because the initial
      // focused control may disappear when a loading turn becomes an image.
      useEffect(() => {
        if (state.open) {
          wasOpen.current = true
          const frame = window.requestAnimationFrame(() => {
            const dialog = dialogRef.current
            if (dialog !== null && !dialog.contains(document.activeElement)) dialog.focus()
          })
          return () => window.cancelAnimationFrame(frame)
        }
        if (!wasOpen.current) return undefined
        wasOpen.current = false
        controller.restoreFocus()
        return undefined
      }, [state.open, state.phase])

      useEffect(() => {
        if (!state.open) return undefined
        const onKeyDown = (event) => {
          if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return
          if (event.ctrlKey || event.altKey || event.metaKey) return
          if (event.key === 'Escape' && !event.shiftKey) {
            event.preventDefault()
            event.stopPropagation()
            controller.close()
            return
          }
          if (event.key !== 'Tab') return
          const dialog = dialogRef.current
          if (!dialog) return
          const selector = 'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
          const items = [...dialog.querySelectorAll(selector)].filter(item => item.getClientRects().length > 0)
          if (items.length === 0) {
            event.preventDefault()
            event.stopPropagation()
            dialog.focus()
            return
          }
          const index = items.indexOf(document.activeElement)
          const nextIndex = event.shiftKey
            ? (index <= 0 ? items.length - 1 : index - 1)
            : (index < 0 || index === items.length - 1 ? 0 : index + 1)
          event.preventDefault()
          event.stopPropagation()
          items[nextIndex].focus()
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [state.open])

      if (!state.open) return null

      const sessionLabel = state.title || state.sessionId || translate('dialog.title')
      const dialogTitle = isError ? translate('dialog.error.title') : translate('dialog.title')
      const subtitle = isError
        ? sessionLabel
        : isReady ? translate('dialog.ready.description') : translate('dialog.description')

      let statusText = ''
      let progressPercent = null
      if (isBusy) {
        if (state.phase === 'preparing') {
          statusText = state.pages > 0
            ? translate('dialog.loading.historyPages', { pages: state.pages })
            : translate('dialog.loading.history')
        } else if (state.progressTotal > 0) {
          const current = Math.min(state.progressCurrent, state.progressTotal)
          statusText = translate('dialog.loading.renderProgress', { current, total: state.progressTotal })
          progressPercent = Math.round((current / state.progressTotal) * 100)
        } else {
          statusText = translate('dialog.loading.render')
        }
      }

      return (
        <div className="dsh-sss-root">
          <style>{STYLES}</style>
          <div className="dsh-sss-mask" aria-hidden="true" onClick={controller.close} />
          <div
            ref={dialogRef}
            className="dsh-sss-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-busy={isBusy}
            data-phase={state.phase}
            tabIndex={-1}
          >
            <div className="dsh-sss-sr-only" role="status" aria-live="polite" aria-atomic="true">
              {isBusy ? statusText : isReady && state.noticeKey !== '' ? translate(state.noticeKey) : ''}
            </div>
            <header className="dsh-sss-head">
              <div className="dsh-sss-heading">
                <h2 id={titleId} className="dsh-sss-title">{dialogTitle}</h2>
                <p className="dsh-sss-subtitle">{subtitle}</p>
              </div>
              <button type="button" className="dsh-sss-close" aria-label={translate('dialog.close')}
                onClick={controller.close}>
                <CloseIcon />
              </button>
            </header>

            <div className="dsh-sss-body">
              {isBusy && (
                <div className="dsh-sss-loading">
                  <span className="dsh-sss-spinner" aria-hidden="true" />
                  <p className="dsh-sss-loading-title">{translate('dialog.loading.title')}</p>
                  <p className="dsh-sss-loading-text">{statusText}</p>
                  <div
                    className={`dsh-sss-progress${progressPercent === null ? ' is-indeterminate' : ''}`}
                    role="progressbar"
                    aria-label={translate('dialog.loading.title')}
                    aria-valuetext={statusText}
                    aria-valuemin={progressPercent === null ? undefined : 0}
                    aria-valuemax={progressPercent === null ? undefined : 100}
                    aria-valuenow={progressPercent ?? undefined}
                  >
                    <div className="dsh-sss-progress-fill"
                      style={progressPercent === null ? undefined : { width: `${progressPercent}%` }} />
                  </div>
                </div>
              )}

              {isError && (
                <div className="dsh-sss-error" role="alert">
                  <span className="dsh-sss-error-icon"><WarningIcon /></span>
                  <p className="dsh-sss-error-text">{translate(state.errorKey || 'dialog.error.capture')}</p>
                </div>
              )}

              {isReady && (
                <div className="dsh-sss-ready">
                  <div className="dsh-sss-meta">
                    <span className="dsh-sss-subject" title={sessionLabel}>{sessionLabel}</span>
                    <span className="dsh-sss-dimensions">
                      {translate('dialog.dimensions', { width: state.width, height: state.height })}
                    </span>
                  </div>
                  <div className="dsh-sss-preview">
                    <img
                      className="dsh-sss-image"
                      src={state.imageUrl}
                      alt={translate('dialog.imageAlt', { title: sessionLabel })}
                      draggable={false}
                    />
                  </div>
                </div>
              )}
            </div>

            <footer className="dsh-sss-footer">
              {isReady && state.noticeKey !== '' && (
                <p className={`dsh-sss-notice is-${state.noticeTone || 'success'}`}>
                  {translate(state.noticeKey)}
                </p>
              )}
              <div className="dsh-sss-actions">
                {isBusy && (
                  <button type="button" className="dsh-sss-button is-secondary" onClick={controller.close}>
                    {translate('dialog.cancel')}
                  </button>
                )}
                {isError && (
                  <>
                    <button type="button" className="dsh-sss-button is-secondary" onClick={controller.close}>
                      {translate('dialog.close')}
                    </button>
                    <button type="button" className="dsh-sss-button is-primary" onClick={controller.retry}>
                      {translate('dialog.retry')}
                    </button>
                  </>
                )}
                {isReady && (
                  <>
                    <button type="button" className="dsh-sss-button is-quiet" onClick={controller.close}>
                      {translate('dialog.close')}
                    </button>
                    {state.shareSupported && (
                      <button type="button" className="dsh-sss-button is-secondary"
                        disabled={state.busyAction !== ''}
                        onClick={() => { void controller.shareImage() }}>
                        {translate(state.busyAction === 'share' ? 'dialog.share.opening' : 'dialog.share')}
                      </button>
                    )}
                    <button type="button" className="dsh-sss-button is-secondary" onClick={controller.downloadImage}>
                      {translate('dialog.download')}
                    </button>
                    <button type="button" className="dsh-sss-button is-primary"
                      disabled={state.busyAction !== ''}
                      onClick={() => { void controller.copyImage() }}>
                      {translate(state.busyAction === 'copy' ? 'dialog.copying' : 'dialog.copy')}
                    </button>
                  </>
                )}
              </div>
            </footer>
          </div>
        </div>
      )
    }

    return Overlay
  }

  function shareSupportedFor(blob, name) {
    try {
      if (typeof navigator === 'undefined'
        || typeof File === 'undefined'
        || typeof navigator.share !== 'function'
        || typeof navigator.canShare !== 'function') return false
      return navigator.canShare({ files: [new File([blob], name, { type: 'image/png' })] })
    } catch {
      return false
    }
  }

  return {
    inject: ['slots', 'locale', 'contextMenus', 'sessions'],
    apply(ctx) {
      const t = ctx.locale.bind(NS)
      const controller = createController(ctx, t)
      const Overlay = createOverlay(controller)

      ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'session-screenshot: dictionaries')

      ctx.effect(() => ctx.slots.inject('contextMenu.icon', () => ctx.slots.register({
        name: 'contextMenu.icon',
        key: 'session-screenshot.share',
      }, MenuIcon)), 'session-screenshot: menu icon')

      ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'session-screenshot',
        order: 1000,
        locale: NS,
      }, Overlay)), 'session-screenshot: dialog overlay')

      ctx.effect(() => ctx.contextMenus.register({
        id: 'session-screenshot.share',
        target: 'sessionHeader',
        order: 300,
        observe: () => [ctx.locale],
        resolve: ({ sessionId }) => [{
          id: 'share',
          label: t('action.share'),
          icon: { key: 'session-screenshot.share' },
          separatorBefore: true,
          run: () => { controller.begin(sessionId) },
        }],
      }), 'session-screenshot: session header menu')

      ctx.effect(() => () => { controller.dispose() }, 'session-screenshot: capture cleanup')
    },
  }
}
