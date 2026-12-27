import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { en, zh } from '../src/client/locales.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = relative => readFileSync(path.join(root, relative), 'utf8')
const pkg = JSON.parse(read('package.json'))

test('the bundle points at its host and browser entry points', () => {
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.equal(pkg.dsh.client.immediately, true)
  assert.equal(pkg.exports['.'], './index.js')
  assert.equal(pkg.exports['./client'], './client.js')
  assert.equal(pkg.exports['./icon'], './icon.svg')
  assert.equal(pkg.engines, undefined)
  assert.equal(pkg.peerDependencies, undefined)
  assert.match(read('cordis.patch.yml'), new RegExp(pkg.name.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')))
  for (const file of ['index.js', 'client.js', 'icon.svg', 'locale/en.json', 'locale/zh.json', 'README.md']) {
    assert.equal(existsSync(path.join(root, file)), true, `${file} should exist`)
  }
})

test('both baseline locale dictionaries have exactly the same UI keys', () => {
  assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort())
  for (const key of Object.keys(en)) {
    assert.equal(typeof en[key], 'string')
    assert.ok(en[key].length > 0, `en.${key} should not be empty`)
    assert.ok(zh[key].length > 0, `zh.${key} should not be empty`)
  }
})

test('plugin display metadata is localized and describes the requested action', () => {
  const enMeta = JSON.parse(read('locale/en.json')).meta
  const zhMeta = JSON.parse(read('locale/zh.json')).meta
  assert.equal(enMeta.title, 'Session screenshot')
  assert.equal(zhMeta.title, '会话截图')
  assert.match(enMeta.description, /More actions/u)
  assert.match(zhMeta.description, /更多操作/u)
  assert.equal('detail' in enMeta, false, 'the optional image detail page is intentionally omitted')
  assert.equal('detail' in zhMeta, false)
})

test('the exported icon is a self-contained, script-free 36px vector', () => {
  const icon = statSync(path.join(root, 'icon.svg'))
  assert.ok(icon.size > 0 && icon.size < 256 * 1024)
  const svg = read('icon.svg')
  assert.match(svg, /width="36" height="36" viewBox="0 0 36 36"/u)
  for (const forbidden of ['<script', '<style', 'onload=', '<foreignObject', '<text', '<image']) {
    assert.equal(svg.includes(forbidden), false, `icon should not contain ${forbidden}`)
  }
})

test('the built client registers itself in the DSH module loader format', () => {
  const client = read('client.js')
  assert.match(client, new RegExp(`id: ${JSON.stringify(pkg.name).replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')}`))
  assert.match(client, /window\.__ModuleLoader__\.load\(/u)
  assert.match(client, /return __DSH_SESSION_SCREENSHOT__\.createClient\(require\)/u)
  assert.equal(client.includes('require("@deepseek-ai/'), false, 'must not import DSH Client packages as values')
})

test('the UI uses the DSH context-menu target and root overlay', () => {
  const source = read('src/client/index.jsx')
  assert.match(source, /target: 'sessionHeader'/u)
  assert.match(source, /'shell\.overlay'/u)
  assert.match(source, /'contextMenu\.icon'/u)
  assert.match(source, /name: 'contextMenu\.icon'/u)
  assert.match(source, /name: 'shell\.overlay'/u)
})

test('the renderer strips inherited custom properties before serializing the SVG', () => {
  const source = read('src/client/capture.js')
  assert.match(source, /onCloneEachNode/u)
  assert.match(source, /property\.startsWith\('--'\)/u)
  assert.match(source, /clone\.style\.removeProperty\(property\)/u)
})

test('a tracked third-party notice is present for the bundled renderer', () => {
  const notices = read('THIRD_PARTY_NOTICES.md')
  assert.match(notices, /modern-screenshot 4\.7\.0/u)
  assert.match(notices, /Permission is hereby granted/u)
})
