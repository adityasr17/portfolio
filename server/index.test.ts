import assert from 'node:assert/strict'
import { once } from 'node:events'
import type { AddressInfo } from 'node:net'
import { test, type TestContext } from 'node:test'
import { createApp } from './app.js'
import { openStore, openWebsiteStore, type MessageStore } from './store.js'

const input = { name: 'Ada', email: 'ada@example.org', message: 'Let’s work together.' }

async function fixture(t: TestContext, replace?: Partial<MessageStore>) {
  const store = await openStore('', ':memory:')
  const server = createApp({ ...store, ...replace }).listen(0, '127.0.0.1')
  t.after(async () => {
    server.close()
    await store.close()
  })
  await once(server, 'listening')
  const url = 'http://127.0.0.1:' + (server.address() as AddressInfo).port + '/api/contact'
  const post = (body: unknown) => fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  return { store, url, post }
}

test('saves trimmed submissions without exposing an inbox', async (t) => {
  const { store, url, post } = await fixture(t)
  const response = await post({ ...input, name: '  Ada  ', extra: 1 })
  assert.equal(response.status, 201)
  const [{ createdAt, ...record }] = await store.recent()
  assert.deepEqual(record, input)
  assert.ok(Date.parse(createdAt))
  assert.equal((await fetch(url)).status, 404)
})

test('rejects invalid, empty and oversized data', async (t) => {
  const { store, post } = await fixture(t)
  for (const patch of [{ email: 'invalid' }, { name: {} }, { message: ' ' }, { message: 'x'.repeat(2001) }]) {
    assert.equal((await post({ ...input, ...patch })).status, 400)
  }
  assert.equal((await post({ ...input, message: 'x'.repeat(20000) })).status, 413)
  assert.deepEqual(await store.recent(), [])
})

test('limits repeated submissions', async (t) => {
  const { post } = await fixture(t)
  for (let i = 0; i < 5; i++) assert.equal((await post(input)).status, 201)
  assert.equal((await post(input)).status, 429)
})

test('storage failures do not report success or expose internal details', async (t) => {
  const { post } = await fixture(t, { insert: async () => { throw new Error('internal error') } })
  const response = await post(input)
  assert.equal(response.status, 500)
  assert.doesNotMatch(await response.text(), /internal error/)
})

test('Render never falls back to temporary SQLite storage', async (t) => {
  const store = await openWebsiteStore({ RENDER: 'true', MONGODB_URI: '  ' })
  assert.equal(store, null)
  const server = createApp(store, true).listen(0, '127.0.0.1')
  t.after(() => { server.close() })
  await once(server, 'listening')
  const response = await fetch('http://127.0.0.1:' + (server.address() as AddressInfo).port + '/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  })
  assert.equal(response.status, 503)
  assert.match(await response.text(), /email link/)
})

test('Render applies the contact limit separately to each forwarded client', async (t) => {
  const store = await openStore('', ':memory:')
  const server = createApp(store, true).listen(0, '127.0.0.1')
  t.after(async () => { server.close(); await store.close() })
  await once(server, 'listening')
  const post = (ip: string) => fetch('http://127.0.0.1:' + (server.address() as AddressInfo).port + '/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip },
    body: JSON.stringify(input),
  })
  for (let i = 0; i < 5; i++) assert.equal((await post('192.0.2.1')).status, 201)
  assert.equal((await post('192.0.2.1')).status, 429)
  assert.equal((await post('192.0.2.2')).status, 201)
})
