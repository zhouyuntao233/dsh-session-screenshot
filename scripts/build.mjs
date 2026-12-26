/**
 * Bundle the browser source and modern-screenshot into the single client.js
 * artifact that DSH's Module Loader serves.
 *
 * Install the two build-only packages in this directory first:
 *   npm install --no-save esbuild@0.28.2 modern-screenshot@4.7.0
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'))
const outfile = path.join(root, 'client.js')
const globalName = '__DSH_SESSION_SCREENSHOT__'

const result = await build({
  absWorkingDir: root,
  entryPoints: ['src/client/index.jsx'],
  bundle: true,
  write: false,
  format: 'iife',
  globalName,
  platform: 'browser',
  target: ['chrome120', 'safari17', 'firefox120'],
  minify: true,
  legalComments: 'inline',
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  logLevel: 'info',
})

const source = result.outputFiles[0].text
if (!source.includes('createClient')) throw new Error('The client bundle does not export createClient')
if (source.includes('window.__ModuleLoader__.load(')) throw new Error('The bundled source unexpectedly registers itself')

const header = [
  '/*!',
  ' * Built from src/client by scripts/build.mjs.',
  ' * Bundles modern-screenshot 4.7.0 (https://github.com/qq15725/modern-screenshot).',
  ' * Copyright (c) 2021-present wxm. MIT License.',
  ' *',
  ' * Permission is hereby granted, free of charge, to any person obtaining a copy',
  ' * of this software and associated documentation files (the "Software"), to deal',
  ' * in the Software without restriction, including without limitation the rights',
  ' * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell',
  ' * copies of the Software, and to permit persons to whom the Software is',
  ' * furnished to do so, subject to the following conditions:',
  ' *',
  ' * The above copyright notice and this permission notice shall be included in',
  ' * all copies or substantial portions of the Software.',
  ' *',
  ' * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR',
  ' * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,',
  ' * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE',
  ' * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER',
  ' * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING',
  ' * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS',
  ' * IN THE SOFTWARE. Full notice: THIRD_PARTY_NOTICES.md.',
  ' */',
  '',
].join('\n')
const footer = [
  '',
  `window.__ModuleLoader__.load({`,
  `  id: ${JSON.stringify(pkg.name)},`,
  '  factory(require) {',
  `    return ${globalName}.createClient(require);`,
  '  },',
  '});',
  '',
].join('\n')

const artifact = `${header}${source}${footer}`
await writeFile(outfile, artifact)
console.log(`Built ${path.relative(root, outfile)} (${(Buffer.byteLength(artifact) / 1024).toFixed(1)} KiB)`)
