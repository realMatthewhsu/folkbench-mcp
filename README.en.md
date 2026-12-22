<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Daily reports, relay comparisons and Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/en/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[AI API rankings](https://folkbench.com/en/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-rankings) · [Model checks](https://folkbench.com/en/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-arena) · [Create an account](https://folkbench.com/register?lang=en&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-register) · [Connect MCP](#quickstart)**

[简体中文](README.md) · **English** · [日本語](README.ja.md) · [Español](README.es.md) · [Русский](README.ru.md)

</div>

# Folkbench MCP Server

Use this local Model Context Protocol (MCP) server to read daily reports, compare API prices and find research published by [Folkbench](https://folkbench.com/en/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-home). It connects over stdio and comes with [eight read-only tools](#tools) and [three optional Agent Skills](#skills). It reads published results without routing inference requests or running new tests.

Start the local server from [Claude Code](docs/clients.md#claude-code), [Codex](docs/clients.md#codex), [Cursor](docs/clients.md#cursor), or [VS Code](docs/clients.md#vs-code).

[Set up the MCP server](#quickstart) with a verified email and a key from your [personal dashboard](https://folkbench.com/en/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-keys#keys). You can browse the public rankings without signing in.

<a id="quickstart"></a>

## MCP setup for Claude Code, Codex, Cursor and VS Code

1. [Register with Folkbench](https://folkbench.com/register?lang=en&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-register), verify your email and open **Personal dashboard → Access keys** from the account menu. Create a key for this device and save it immediately. You will only see it once.
2. Download and extract the repository. Use Node.js 22.18+ or 24 LTS. No dependency installation or build is required. Set `FOLKBENCH_MCP_KEY` in the environment that launches your client.
3. Open the [client configuration guide](docs/clients.md#setup). Merge your client's template into your configuration and replace the sample path with an absolute path.
4. Restart your client. Ask it to run `list_snapshots`, then use the latest published date to list Claude models with measured routes in `get_daily_digest`.

For [Codex](https://developers.openai.com/codex/mcp/), add this entry to `~/.codex/config.toml`.

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

The local process sends tool names and arguments to Folkbench and uses your personal key for authentication. Keep secrets out of chats, screenshots, issues and repositories. No model provider key is needed.

## Questions to ask your coding assistant

| Task | Try this prompt |
| :--- | :--- |
| Choose a provider for Claude Code | List Claude models with measured routes in the latest Folkbench report. Let me choose one, then compare sample sizes, availability and stability for each group on that date. Link the source. |
| Estimate Codex costs | Compare GPT-6.3 Astra prices on Folkbench for 100,000 input and 20,000 output tokens. Group estimates by currency and flag missing prices. |
| Compare Gemini API latency | Use Folkbench to find Gemini models with measurements. Let me pick one, then compare time to first token, sample size and observation window on the current board. Flag missing data. |
| Check model consistency | Ask me for the provider, model and group. Fetch the matching direct probes from Folkbench. Show agreements, comparable answers, timestamps and sources. Flag missing evidence. |

<a id="tools"></a>

## Eight read-only MCP tools

| Tool | Scope |
| :--- | :--- |
| `get_daily_digest` | Read coverage, new relays and recent articles. Add `model_id` for up to five measured relays. |
| `get_station` | Search by name or slug for listed models, groups, data security and refund terms. |
| `get_model_rankings` | Check a model's measured groups, sample sizes, availability, stability, latency and estimated session cost. |
| `compare_relays` | Compare two to five stations for one exact model, keeping the original ranks. |
| `get_integrity` | Read dated direct-probe results for the same station, model, protocol and group. |
| `get_prices` | Compare official reference prices and group quotes with units, currency and dates. |
| `list_snapshots` | Discover published dates and versions in the past 30 Beijing calendar days. |
| `search_content` | Search blog articles and research by keyword and language. Get summaries and source links. |

<a id="skills"></a>

## Optional Agent Skills

Place each selected folder, including `SKILL.md`, in your client's skills directory.

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md) — Compare coverage and availability across the last two published dates.
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md) — Compare prices for 1M input and 200k output tokens a day.
- [**folkbench-research**](skills/folkbench-research/SKILL.md) — Find and cite studies about reasoning effort.

## LLM API pricing, latency and reliability

Compare API providers for the same Claude, GPT or Gemini model. Check availability, latency, sample sizes and prices for each service group.

**Two GPT routes show 100% availability. Which would you use for an afternoon of coding?** In [this daily report](#comparison), the estimated costs differed by ¥0.032, but the stability scores were 6.01 percentage points apart.

| Question | Where to look |
| :--- | :--- |
| Who offers this model? | [Directory](https://folkbench.com/en/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-stations) · [Compare relays](https://folkbench.com/en/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-compare) |
| How well do long jobs hold up? How quickly do answers start? | [Stability](https://folkbench.com/en/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-stability) · [Latency](https://folkbench.com/en/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-latency) |
| What might a coding session cost? | [Session cost](https://folkbench.com/en/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-cost) |
| How does Folkbench check model behavior? | [Model checks](https://folkbench.com/en/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-arena) · [Methodology](https://folkbench.com/en/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-methods) |
| Where can I review the experiments? | [Blog](https://folkbench.com/en/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-blog) · [Research](https://folkbench.com/en/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-research) · [Research site](https://research.folkbench.com/) |

Use a [quick test](https://folkbench.com/en/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-quick-test) to check a route you already use. Guests get two checks per day. [Sign up and log in](https://folkbench.com/register?lang=en&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-register) for five daily checks and the option to retrieve the model list from your own endpoint. Website tests and MCP calls have separate limits.

<a id="comparison"></a>

## GPT API pricing and stability in a daily benchmark

The [December 21, 2026 archive](https://folkbench.com/data/v1/daily/2026-12-21.json) contained eight measured relays for [GPT-6.3 Astra](https://folkbench.com/en/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-model). Here are two, with the original ranks and group labels.

| Relay and group | Availability | Samples | Stability | Probe agreement | Input / output¹ |
| :--- | ---: | ---: | ---: | ---: | ---: |
| #2 [AiCode](https://folkbench.com/en/services/aicode?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-aicode) · `018 OpenAI 不降智` | 100% | 48 | 84.81% | 19/30 | ¥1.44 / ¥7.20 |
| #3 [Khala](https://folkbench.com/en/services/khala?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-khala) · `GPT 高速稳定组` | 100% | 47 | 90.82% | 19/30 | ¥1.60 / ¥8.00 |

¹ CNY per million tokens. The windows ended at 12:30 and 13:00 UTC respectively.

Assume 100,000 input and 20,000 output tokens. AiCode costs `0.1 × 1.44 + 0.02 × 7.20 = ¥0.288`. Khala costs `0.1 × 1.60 + 0.02 × 8.00 = ¥0.320`. These estimates exclude cache discounts, retries and extra fees.

**AiCode would save ¥0.032. Khala's measured stability was 6.01 percentage points higher.** If a single interruption would force a restart, repeat your actual workload on both groups before deciding. Each matched 19 of 30 comparable probe answers. That alone cannot establish model substitution.

<details>
<summary>Source version and arguments for compare_relays</summary>

Snapshot `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`. For dates outside the 30-day window, check the linked archive. For a recent comparison, pick a date with `list_snapshots`.

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["aicode","khala"]}
```

</details>

## Frequently asked questions

**Does the first provider in a ranking fit my workload?** Check the exact model and group first. For long jobs, compare stability and sample sizes. For interactive work, check time to first token on the current board. Use `compare_relays` for two to five providers on the same date and `get_prices` to check their quotes.

**Can the server detect model substitution?** It retrieves published direct probes for a specific provider, model, group and protocol. A single answer or an agreement rate cannot prove substitution. Use the website's quick test for your own endpoint and keep provider keys out of chat.

**Is this the Telegram report?** The group posts a rotating model at 10:00 and 18:00 Beijing time. MCP summarizes the [daily archive](https://folkbench.com/data/v1/daily.json) on demand. Publication runs at 20:30. Unchanged data or a failed publication can leave the previous archive in place. Check [published dates](https://folkbench.com/data/v1/history.json). The tool never reads or posts group messages.

**How should I cite a comparison?** Include Folkbench, archive date, version and source URL. Measured results require published availability and at least three samples. Catalog-only entries are excluded from measured comparisons. Prices can include unmeasured offers. Published order may include commercial and editorial placement. Check each group's window and units. Missing data stays empty.

**How much can I use?** The first version is free. Three active keys per verified account share 30 calls a minute, 500 daily and three concurrent calls. Daily usage resets at midnight Beijing time. Handshakes and tool discovery are free. Accepted calls count even if execution fails. The dashboard keeps 30 days of call metadata and omits arguments and responses.

## Community and license

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench blog](https://folkbench.com/en/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-blog)

When reporting an issue, include your client version, model, archive date and steps to reproduce. Remove personal data and credentials.

Code and skills use [Apache-2.0](LICENSE). Public snapshots are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The Folkbench name, logo, brand artwork and third-party materials are excluded.

<p align="center"><b><a href="https://folkbench.com/en/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=en-footer">folkbench.com ↗</a></b></p>
