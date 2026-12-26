import test from 'node:test'
import assert from 'node:assert/strict'
import {
  MAX_CANVAS_AREA,
  MAX_CANVAS_SIDE,
  computeRenderScale,
  formatScreenshotFilename,
  safeFilenamePart,
} from '../src/client/render-policy.js'

test('a normal conversation keeps a crisp 2x render at Retina density', () => {
  assert.equal(computeRenderScale(900, 2000, 2), 2)
})

test('the render scale shrinks before the canvas reaches the side limit', () => {
  const scale = computeRenderScale(1000, 20_000, 2)
  assert.equal(scale, 1.5)
  assert.ok(1000 * scale <= MAX_CANVAS_SIDE)
  assert.ok(20_000 * scale <= MAX_CANVAS_SIDE)
})

test('a very long conversation still fits by reducing scale to 0.5x', () => {
  const scale = computeRenderScale(1000, 60_000, 2)
  assert.equal(scale, 0.5)
  assert.ok(1000 * scale * 60_000 * scale <= MAX_CANVAS_AREA)
})

test('an image that would need less than 0.5x is rejected instead of cropped', () => {
  assert.equal(computeRenderScale(1000, 60_001, 2), null)
  assert.equal(computeRenderScale(0, 2000, 2), null)
  assert.equal(computeRenderScale(900, Number.NaN, 2), null)
})

test('the scale respects the area guard and never exceeds 2x', () => {
  const width = 5000
  const height = 20_000
  const scale = computeRenderScale(width, height, 3)
  assert.notEqual(scale, null)
  assert.ok(scale <= 2)
  assert.ok(width * height * scale * scale <= MAX_CANVAS_AREA)
})

test('filenames drop path separators and reserved characters but keep CJK text', () => {
  assert.equal(
    formatScreenshotFilename('Fix: login/flow?', 'abc', new Date(2026, 0, 2, 3, 4, 5)),
    'Fix login flow-20260102-030405.png',
  )
  assert.equal(
    formatScreenshotFilename('排查：登录失败', 'abc', new Date(2026, 0, 2, 3, 4, 5)),
    '排查：登录失败-20260102-030405.png',
  )
})

test('the session identity is a safe filename fallback', () => {
  const name = formatScreenshotFilename('', 'abc:def', new Date(2026, 0, 2, 3, 4, 5))
  assert.equal(name, 'abcdef-20260102-030405.png')
  assert.equal(formatScreenshotFilename('...', '', new Date(2026, 0, 2, 3, 4, 5)).endsWith('.png'), true)
})

test('a filename component never keeps reserved path characters', () => {
  const part = safeFilenamePart('a/b\\c:d*e?f"g<h>i|j')
  assert.equal(/[\\/:*?"<>|]/u.test(part), false)
})
