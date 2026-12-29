import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const indexSource = fs.readFileSync(path.join(root, 'index.mjs'), 'utf8')

test('package version matches the version reported by the host plugin', () => {
  const runtimeVersion = /const VERSION = '([^']+)'/.exec(indexSource)
  assert.ok(runtimeVersion, 'index.mjs must declare VERSION')
  assert.equal(runtimeVersion[1], manifest.version)
})

test('DSH engine and compatibility declarations agree and cover 0.3.0-rc.4 and 0.4.0-rc.1', () => {
  const range = '>=0.2.0-rc.2 <0.4.0-0 || 0.4.0-rc.1'
  assert.equal(manifest.engines.dsh, range)
  assert.equal(manifest.dsh.compatibility.dsh, range)
  assert.equal(manifest.dsh.compatibility.dshReleases['0.3.0-rc.4'], 'compatible')
  assert.equal(manifest.dsh.compatibility.dshReleases['0.4.0-rc.1'], 'compatible')
})
