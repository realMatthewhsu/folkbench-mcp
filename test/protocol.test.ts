import { strict as assert } from 'node:assert'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'

const client = { name: 'folkbench-test', version: '1' }
function exchange(...messages: object[]) {
  const input = messages.map(message => JSON.stringify({ jsonrpc: '2.0', ...message })).join('\n') + '\n'
  const child = spawnSync(process.execPath, ['src/server.ts'], { encoding: 'utf8', timeout: 10000, input,
    env: { ...process.env, FOLKBENCH_MCP_KEY: undefined } })
  assert.equal(child.status, 0, child.error?.message ?? child.stderr)
  return child.stdout.trim().split('\n').map(line => JSON.parse(line))
}

test('stdio handshake works, but a missing credential never opens an anonymous data path', () => {
  const replies = exchange(
    { id: 0, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: client } },
    { method: 'notifications/initialized' },
    { id: 'tools', method: 'tools/list' },
    { id: 2, method: 'tools/call', params: { name: 'get_daily_digest' } },
    { id: 3, method: 'ping' },
  )
  assert.equal(replies.length, 4)
  assert.equal(replies[0].result.protocolVersion, '2025-11-25')
  assert.match(replies[0].result.instructions, /search_content.*"blog".*"research".*"brief"/)
  for (const id of ['tools', 2]) assert.equal(replies.find(row => row.id === id).error.code, -32001)
  assert.deepEqual(replies.find(row => row.id === 3).result, {})
})

test('per-request discovery and version errors work without a handshake', () => {
  const _meta = {
    'io.modelcontextprotocol/protocolVersion': '2026-07-28',
    'io.modelcontextprotocol/clientCapabilities': {}, 'io.modelcontextprotocol/clientInfo': client,
  }
  const [discovery, mismatch] = exchange(
    { id: 1, method: 'server/discover', params: { _meta } },
    { id: 2, method: 'tools/list', params: { _meta: { ..._meta, 'io.modelcontextprotocol/protocolVersion': '2099-01-01' } } },
  )
  assert.equal(discovery.result.resultType, 'complete')
  assert.ok(discovery.result.supportedVersions.includes('2026-07-28'))
  assert.match(discovery.result.instructions, /search_content.*"blog".*"research".*"brief"/)
  assert.equal(mismatch.error.code, -32022)
})

test('duplicate pending request ID error carries that ID', () => {
  const replies = exchange(
    { id: 0, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: client } },
    { method: 'notifications/initialized' },
    { id: 7, method: 'tools/list' },
    { id: 7, method: 'tools/list' },
  )
  assert.ok(replies.some(row => row.id === 7 && row.error?.message === 'Duplicate request ID'))
})
