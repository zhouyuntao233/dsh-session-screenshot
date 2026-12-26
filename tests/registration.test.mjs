import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('the built client loads through the module loader and registers its DSH seams', () => {
  let registration
  globalThis.window = {
    navigator: { userAgent: 'Mozilla/5.0 Chrome/130.0.0.0 Safari/537.36' },
    __ModuleLoader__: { load(record) { registration = record } },
  }
  try {
    vm.runInThisContext(readFileSync(path.join(root, 'client.js'), 'utf8'), { filename: 'client.js' })
  } finally {
    delete globalThis.window
  }

  assert.equal(registration.id, '@local/session-screenshot')
  const React = {
    createElement: () => null,
    Fragment: Symbol('Fragment'),
    useEffect() {},
    useId() { return 'title' },
    useRef(value) { return { current: value } },
    useSyncExternalStore() { return { open: false } },
  }
  const plugin = registration.factory(id => {
    if (id === 'react') return React
    throw new Error(`unexpected runtime import: ${id}`)
  })
  assert.deepEqual(plugin.inject, ['slots', 'locale', 'contextMenus', 'sessions'])

  const calls = []
  let menuRegistration
  const ctx = {
    effect(fn) { fn(); return () => {} },
    locale: {
      bind() { return key => key },
      register(ns, dictionaries) {
        calls.push(['locale', ns, Object.keys(dictionaries).sort().join(',')])
        return () => {}
      },
    },
    slots: {
      inject(key, callback) {
        calls.push(['inject', key])
        return callback()
      },
      register(entry) {
        calls.push(['register', entry.name, entry.id ?? entry.key])
        return () => {}
      },
    },
    contextMenus: {
      register(entry) {
        menuRegistration = entry
        calls.push(['menu', entry.id, entry.target, entry.order])
        return () => {}
      },
    },
    sessions: {
      list: { getSnapshot: () => ({ byId: {} }) },
      binding: () => undefined,
    },
  }

  plugin.apply(ctx)

  assert.deepEqual(calls, [
    ['locale', 'session-screenshot', 'en,zh'],
    ['inject', 'contextMenu.icon'],
    ['register', 'contextMenu.icon', 'session-screenshot.share'],
    ['inject', 'shell.overlay'],
    ['register', 'shell.overlay', 'session-screenshot'],
    ['menu', 'session-screenshot.share', 'sessionHeader', 300],
  ])

  const actions = menuRegistration.resolve({ sessionId: 'session-1' })
  assert.equal(actions.length, 1)
  assert.equal(actions[0].id, 'share')
  assert.equal(actions[0].icon.key, 'session-screenshot.share')
  assert.equal(actions[0].separatorBefore, true)
  assert.equal(typeof actions[0].run, 'function')
})
