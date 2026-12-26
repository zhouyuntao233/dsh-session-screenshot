/**
 * Pure limits and naming rules for the screenshot renderer.
 * Keeping these free of DOM dependencies lets them run under plain Node tests.
 */

/** Hard browser-canvas guard for either image edge. */
export const MAX_CANVAS_SIDE = 30_000
/** Hard browser-canvas guard for the total pixel area. */
export const MAX_CANVAS_AREA = 100_000_000
/** Below this scale the screenshot would no longer be readable. */
export const MIN_RENDER_SCALE = 0.5

/**
 * Pick a pixel ratio that keeps the captured canvas inside conservative Chromium
 * limits while retaining a crisp 1–2x image for ordinary sessions.
 * @param width CSS pixel width.
 * @param height CSS pixel height after the full conversation is laid out.
 * @param devicePixelRatio Current display pixel ratio.
 * @returns A scale from 0.5 to 2, or null when one image would be too large.
 */
export function computeRenderScale(width, height, devicePixelRatio = 1) {
  if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(height) || height <= 0) return null
  const dpr = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0
    ? Math.min(2, Math.max(1, devicePixelRatio))
    : 1
  const area = width * height
  const raw = Math.min(
    dpr,
    MAX_CANVAS_SIDE / width,
    MAX_CANVAS_SIDE / height,
    Math.sqrt(MAX_CANVAS_AREA / area),
  )
  if (!Number.isFinite(raw) || raw < MIN_RENDER_SCALE) return null
  return Math.max(MIN_RENDER_SCALE, Math.floor(raw * 100) / 100)
}

/**
 * Make one filename-safe component without removing CJK letters.
 * @param value User-visible session title or identifier.
 * @returns A trimmed component with filesystem-reserved characters replaced.
 */
export function safeFilenamePart(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/gu, ' ')
    .replace(/[\\/:*?"<>|]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .replace(/^[.\s]+|[.\s]+$/gu, '')
    .slice(0, 48)
    .trim()
}

/**
 * Build the download name for one screenshot.
 * @param title Session display title.
 * @param sessionId Session identity used as a fallback.
 * @param now Local timestamp for the capture.
 * @returns A human-readable PNG filename, for example "Fix login-20261226-184501.png".
 */
export function formatScreenshotFilename(title, sessionId, now = new Date()) {
  const fromTitle = safeFilenamePart(title)
  const fromId = safeFilenamePart(sessionId).replace(/[^A-Za-z0-9._-]/gu, '')
  const base = fromTitle || fromId || 'session'
  const pad = value => String(value).padStart(2, '0')
  const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
    + `-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
  return `${base}-${stamp}.png`
}
