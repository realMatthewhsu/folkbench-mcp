# MCP Server 安装与配置 · Folkbench

[简体中文](../README.md) · [English](../README.en.md) · [繁體中文](../README.zh-Hant.md) · [Español](../README.es.md) · [Deutsch](../README.de.md) · [Português](../README.pt.md) · [Français](../README.fr.md) · [Русский](../README.ru.md) · [日本語](../README.ja.md) · [한국어](../README.ko.md) · [Bahasa Indonesia](../README.id.md) · [Tiếng Việt](../README.vi.md)

**[Claude Code](#claude-code) · [Codex](#codex) · [Cursor](#cursor) · [VS Code](#vs-code) · [English setup](#setup)**

Folkbench MCP 是一个本地运行的 Model Context Protocol 服务器。客户端通过 stdio 连接后，可以用 8 个只读工具查日报、读取价格和检索研究文章。

1. 下载仓库并解压，准备 Node.js 22.18+ 或 24 LTS。无需安装第三方依赖或构建。
2. 验证邮箱后在[个人控制台](https://folkbench.com/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-clients-keys#keys)创建密钥。把 `FOLKBENCH_MCP_KEY` 设在启动客户端的环境中。配置文件只引用变量，不写入密钥值。
3. 把下方对应配置合入原文件，替换 `src/server.ts` 的绝对路径。Windows 可用 `C:/Tools/folkbench-mcp/src/server.ts`。保留每个客户端示例中的变量引用格式。
4. 重启客户端，在新会话里输入「调用 Folkbench 的 `list_snapshots`，用最近一次发布的日期查 `get_daily_digest`，列出有实测的型号和来源」。

<a id="setup"></a>

## MCP server setup

Connect your coding assistant to Folkbench over stdio to read daily reports, look up prices and search published research.

1. Download the repository and use Node.js 22.18+ or 24 LTS. No build or dependency installation is required.
2. Verify your email, create a [Folkbench MCP key](https://folkbench.com/en/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-clients-keys#keys) and set `FOLKBENCH_MCP_KEY` in the environment that launches the client. Keep the value out of configuration files. No model provider key is needed.
3. Merge the matching entry below into your settings. Replace the path with the absolute path to `src/server.ts`, for example `C:/Tools/folkbench-mcp/src/server.ts` on Windows. Restart the client and [try a query](#first-call).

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

> Call Folkbench's `list_snapshots`, then use the latest published date in `get_daily_digest`. List Claude models with measured providers. Include the model IDs, archive date and source URL.

For a follow-up, choose one exact `model_id` and keep the same `date` in `get_model_rankings` and `get_prices`. See the [worked comparison](../README.en.md#comparison) for a cost calculation.

## MCP 连接排查 · Troubleshooting

| 现象 | 检查项 |
| --- | --- |
| 服务器无法启动 | 确认客户端能运行 `node`，并且路径指向解压后的 `src/server.ts` 文件。 |
| 能启动，列工具时提示鉴权失败 | 检查邮箱验证状态、密钥是否有效，以及客户端进程能否读取环境变量。不要在聊天里输出密钥。 |
| 查指定日期失败 | 用 `list_snapshots` 选择最近 30 个北京时间自然日内已发布的日期。 |
| 提示达到调用上限 | 按返回的等待时间重试。 |

If the server fails to start, check the Node.js version and the absolute file path. If you see an authentication error, check the email verification state, key status and whether the client inherits the variable. Never paste its value into chat. If you hit a limit, use the retry time in the response.

The adapter implements [MCP stdio](https://modelcontextprotocol.io/specification/latest/basic/transports/stdio) locally. It sends only tool requests over HTTPS to `https://folkbench.com/api/mcp` with the account key as a bearer credential. The endpoint is internal to this adapter. Redirects and unauthenticated fallbacks are disabled. Run `node --test test/*.test.ts` in the project root to check the local handshake and credential boundary without making a live call.
