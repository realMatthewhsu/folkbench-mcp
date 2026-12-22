# Folkbench MCP · Client configuration

[简体中文](../README.md) · [English](../README.en.md) · [日本語](../README.ja.md) · [Español](../README.es.md) · [Русский](../README.ru.md)

Use an absolute path to `src/server.ts` and pass `FOLKBENCH_MCP_KEY` from the environment of the process that starts the client. Keep the secret out of checked-in configuration. For Windows, use a path such as `C:/Tools/folkbench-mcp/src/server.ts`. Merge the entries below with your existing settings.

## [Codex](https://developers.openai.com/codex/mcp/)

`~/.codex/config.toml`

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

## [Claude Code](https://code.claude.com/docs/en/mcp)

`.mcp.json`

```json
{
  "mcpServers": {
    "folkbench": {
      "type": "stdio",
      "command": "node",
      "args": ["/absolute/path/to/folkbench-mcp/src/server.ts"],
      "env": { "FOLKBENCH_MCP_KEY": "${FOLKBENCH_MCP_KEY}" }
    }
  }
}
```

## [Cursor](https://cursor.com/docs/context/mcp)

`~/.cursor/mcp.json`

```json
{
  "mcpServers": {
    "folkbench": {
      "type": "stdio",
      "command": "node",
      "args": ["/absolute/path/to/folkbench-mcp/src/server.ts"],
      "env": { "FOLKBENCH_MCP_KEY": "${env:FOLKBENCH_MCP_KEY}" }
    }
  }
}
```

## [VS Code](https://code.visualstudio.com/docs/copilot/customization/mcp-servers)

`.vscode/mcp.json`

```json
{
  "servers": {
    "folkbench": {
      "type": "stdio",
      "command": "node",
      "args": ["/absolute/path/to/folkbench-mcp/src/server.ts"],
      "env": { "FOLKBENCH_MCP_KEY": "${env:FOLKBENCH_MCP_KEY}" }
    }
  }
}
```

## First call

After restarting the client, ask it to call `list_snapshots`. Use a published date in `get_daily_digest`, then pick an exact `model_id` for a follow-up. If you see an authentication error, check the email verification state, key status and whether the client inherits the variable. Never paste its value into chat. If you hit a limit, use the retry time in the response.

The adapter implements [MCP stdio](https://modelcontextprotocol.io/specification/latest/basic/transports/stdio) locally. It sends only tool requests over HTTPS to `https://folkbench.com/api/mcp` with the account key as a bearer credential. The endpoint is internal to this adapter. Redirects and unauthenticated fallbacks are disabled. Run `node --test test/*.test.ts` in the project root to check the local handshake and credential boundary without making a live call.
