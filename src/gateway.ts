export function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export class RpcError extends Error {
  code: number
  constructor(code: number, message: string) {
    super(message)
    this.code = code
  }
}

export async function gateway(method: 'tools/list' | 'tools/call', params: Record<string, unknown>, signal: AbortSignal) {
  // Only the tool name and arguments cross this boundary. Client metadata stays local.
  const key = process.env.FOLKBENCH_MCP_KEY
  if (!key || !/^fbm_[A-Za-z0-9_-]{43}$/.test(key)) {
    throw new RpcError(-32001, 'Set FOLKBENCH_MCP_KEY using a key from https://folkbench.com/account#keys.')
  }
  const id = crypto.randomUUID()
  const body = JSON.stringify({ jsonrpc: '2.0', method, id, params: method === 'tools/list' ? {} : {
    name: params.name, arguments: params.arguments ?? {},
  } })
  if (Buffer.byteLength(body) > 8192) throw new RpcError(-32602, 'Tool arguments exceed 8192 bytes.')
  const response = await fetch('https://folkbench.com/api/mcp', {
    method: 'POST', redirect: 'error', credentials: 'omit', cache: 'no-store',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: 'Bearer ' + key },
    body, signal: AbortSignal.any([signal, AbortSignal.timeout(30000)]),
  })
  if (response.status === 401 || response.status === 403) {
    throw new RpcError(-32001, 'Check your verified Folkbench account and active MCP key.')
  }
  if (response.status === 429) {
    const seconds = Number(response.headers.get('Retry-After'))
    const wait = Number.isSafeInteger(seconds) && seconds > 0 ? ' Retry after ' + seconds + ' seconds.' : ''
    throw new RpcError(-32000, 'Folkbench account limit reached.' + wait)
  }
  if (!response.ok || !response.body || !/^application\/json\b/i.test(response.headers.get('content-type') ?? '')) {
    throw new Error('Invalid response')
  }
  let size = 0
  const chunks: Uint8Array[] = []
  for await (const chunk of response.body) {
    size += chunk.byteLength
    if (size > 768 * 1024) throw new Error('Oversized response')
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  if (raw.includes(key)) throw new Error('Unsafe response')
  const rpc: unknown = JSON.parse(raw)
  if (!record(rpc) || rpc.id !== id || rpc.jsonrpc !== '2.0') throw new Error('Bad envelope')
  if (record(rpc.error)) throw new RpcError(-32602, 'Check the tool name, arguments and 30-day archive window.')
  const result = rpc.result
  if (!record(result) || !Array.isArray(method === 'tools/list' ? result.tools : result.content)) throw new Error('Bad result')
  return result
}
