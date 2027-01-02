import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { count } from '../src/count.js'

// How many scripts the counter adds to a page on this host.
function scripts(hostname) {
  const added = []
  globalThis.window = {}
  globalThis.location = { hostname }
  globalThis.document = {
    createElement: () => ({ dataset: {} }),
    head: { append: (script) => added.push(script) },
    getElementById: () => ({ addEventListener() {} }),
  }
  count(false)
  return added.length
}

test('visits count on the domain the site is published under, and nowhere private', () => {
  // GitHub Pages reads the domain from this file, and every build copies it along.
  const domain = readFileSync('public/CNAME', 'utf8').trim()
  assert.equal(scripts(domain), 1)
  assert.equal(scripts('dantahir.github.io'), 1)
  for (const host of ['', 'localhost', '127.0.0.1']) assert.equal(scripts(host), 0)
})
