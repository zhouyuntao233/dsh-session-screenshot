import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { CAPTURE_STYLE_PROPERTIES } from '../src/client/style-properties.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('the capture style allowlist excludes custom properties and keeps visual properties', () => {
  assert.ok(CAPTURE_STYLE_PROPERTIES.length > 100)
  assert.equal(CAPTURE_STYLE_PROPERTIES.some(name => name.startsWith('--')), false)
  for (const name of [
    'display', 'position', 'width', 'height', 'color', 'background-color', 'background-image',
    'font-family', 'font-size', 'line-height', 'padding-top', 'margin-top', 'border-top-color',
    'border-top-left-radius', 'box-shadow', 'transform', 'overflow-x', 'z-index', 'white-space',
  ]) {
    assert.equal(CAPTURE_STYLE_PROPERTIES.includes(name), true, `${name} should be captured`)
  }
})

test('the renderer captures the conversation content rather than the session header', () => {
  const source = readFileSync(path.join(root, 'src/client/capture.js'), 'utf8')
  assert.match(source, /const target = view\.content/u)
  assert.match(source, /includeStyleProperties: CAPTURE_STYLE_PROPERTIES/u)
  assert.match(source, /domToCanvas\(target, options\)/u)
})

test('inline code drops copied fixed widths so its last character cannot wrap', () => {
  const source = readFileSync(path.join(root, 'src/client/capture.js'), 'utf8')
  assert.match(source, /clone\.matches\('code'\) && !clone\.closest\('pre'\)/u)
  assert.match(source, /clone\.style\.removeProperty\('width'\)/u)
  assert.match(source, /clone\.style\.removeProperty\('inline-size'\)/u)
})

test('the clone skips folded hidden subtrees and wakes off-screen lazy images', () => {
  const source = readFileSync(path.join(root, 'src/client/capture.js'), 'utf8')
  assert.match(source, /if \(node\.hidden\) return false/u)
  assert.match(source, /async function prepareLazyImages/u)
  assert.match(source, /image\.loading = 'eager'/u)
  assert.match(source, /await prepareLazyImages\(view\.content, signal\)/u)
  assert.equal(source.includes('__sessionScreenshotTimings'), false)
})

test('table scroll wrappers take their content height so a stray scrollbar cannot clip columns', () => {
  const source = readFileSync(path.join(root, 'src/client/capture.js'), 'utf8')
  assert.match(source, /clone\.matches\('\[class\*="tableScroll"\]'\)/u)
  assert.match(source, /clone\.style\.setProperty\('height', 'auto', 'important'\)/u)
  assert.match(source, /const table = clone\.querySelector\('table'\)/u)
  assert.match(source, /cell\.style\.removeProperty\('width'\)/u)
  assert.match(source, /cell\.style\.removeProperty\('inline-size'\)/u)
  assert.match(source, /String\(clone\.className\)\.includes\('tableFill'\)/u)
  assert.equal(source.includes('__ssDebug'), false)
})

test('downloading a PNG does not leave a success notice in the dialog', () => {
  const source = readFileSync(path.join(root, 'src/client/index.jsx'), 'utf8')
  const locales = readFileSync(path.join(root, 'src/client/locales.js'), 'utf8')
  assert.equal(source.includes('dialog.notice.downloaded'), false)
  assert.equal(locales.includes('dialog.notice.downloaded'), false)
  assert.match(source, /setNotice\('', ''\)/u)
})
