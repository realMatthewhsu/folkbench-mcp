<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · Daily reports, relay comparisons and Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/en/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Sponsors](#sponsors) · [Try without signing in](#remote) · [How it works](#mcp) · [Live example](#comparison) · [Quick start](#quickstart) · [10 MCP Tools](#tools) · [Agent Skills](#skills)**

[简体中文](README.md) · **English** · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**Give your AI coding agent live API relay benchmarks, pricing, and integrity checks.**

**[Try without signing in](#remote)** · `https://folkbench.com/mcp` · [Local client with a personal key](#quickstart)

<a id="sponsors"></a>

## Sponsors

These providers help fund Folkbench's daily testing and operations. Descriptions and offers are supplied by each sponsor (check their sites for current terms, and note that links may earn us a commission). Sponsored placements are completely separate from measured rankings and MCP data.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_en"><b>Modelflare</b></a> is an AI gateway operated by U.S.-registered Havenbyte LLC, offering 200+ models—including GPT, Claude, Gemini, Grok, and image/video generation—on a single platform, with global business and enterprise partnerships welcome. Invoices are available.</p>
<p><b>Cache hit-rate guarantee:</b> Select OpenAI Price Priority, Stable, and Premium groups guarantee 65%, 75%, or 85% daily cache hit rates respectively. If eligible traffic falls below target, Modelflare automatically credits the difference to your usage dashboard after settlement.</p>
<p><b>Special rates:</b> A single US$20 top-up unlocks the 0.015× GPT special-rate group, and a single US$50 top-up unlocks the 0.1× Claude special-rate group. Sign up via <a href="https://folkbench.com/go/modelflare?source=readme_en">this exclusive link</a> for US$0.25 in trial credit.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_en"><b>FluxLane</b></a><br>An API gateway built for developer teams using GPT, Claude, Gemini, DeepSeek, and GLM, featuring policy routing, multi-route failover, and model test reports. Companies and universities in China can request contracts, invoices, and bank transfers. Rates start at 0.1×, with CN¥2 in trial credit for new users.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_en"><b>CheapAI</b></a> offers low-cost, easy-to-use API access to large language models. Top-ups start at CNY 20, with several common payment methods available. It’s designed for developers who code frequently, run scripts in batches, or work on a tight budget.</p>
<p>CheapAI adjusts its <b>dynamic price multiplier</b> in real time based on available capacity in its account pool. For GPT, the multiplier can fall as low as 0.06×. The aim is to cut costs per call while keeping the service available.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_en"><b>Modelpure</b></a> offers developers and businesses worldwide a choice of 200+ models, including 48 language models such as GPT, Claude, Gemini and DeepSeek, 71 image models such as gpt-image, nano-banana, wan and seedream, and 86 video models such as seedance, kling, wan and MiniMax. The broad selection keeps growing as popular new models become available.</p>
<p><b>Agent ecosystem</b> · Modelpure offers several ways to connect, including a CLI for one-click agent setup. Quickly connect 60+ popular agents such as WorkBuddy, Doubao Work, Qwen Work, Codex and Claude Code, and analyze usage and costs separately for each agent. Use better models in the tools you already know.</p>
<p><b>Cache guarantee</b> · Select GPT groups guarantee daily cache hit rates of up to 85%, with automatic compensation for any shortfall.</p>
<p><b>Top-up guarantee</b> · Refunds are available within 24 hours, no reason required. <a href="https://folkbench.com/go/modelpure?source=readme_en">Sign up for US$0.25 in credit</a> for a limited time. Invite a friend to register and you can each receive bonus credit equal to 8% of the amount paid.</p>
<p><b>Model deals</b> · A single top-up of at least US$20 unlocks the 0.085× Claude group, and at least US$50 unlocks the 0.015× GPT group. Tiered top-up bonuses reach 15%, with an extra 3% for crypto top-ups, for a combined bonus of up to 18%.</p>
</td>
</tr>
</table>

Interested in sponsoring? Visit [Vendor Join](https://folkbench.com/en/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-sponsors) to learn about the Advanced plan and README sponsorship slots (published after review).

<a id="remote"></a>

## Try without signing in

Add a remote MCP server in your client, select **Streamable HTTP** and paste the URL below. No Node.js installation or API key is needed.

```text
https://folkbench.com/mcp
```

> Use Folkbench to check measured availability and prices for GPT-6.3 Astra. Include source links.

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · Get measured groups from the current availability board, sample sizes, corresponding quotes and sources in one call. Include the version. Ambiguous names return candidates only.
- `get_station` · Find a provider profile by name or slug.
- `get_daily_digest` · See coverage and featured models from the latest public archive.
- `search_content` · `{"kind":"brief","locale":"en"}` · Get the latest news briefs. Change `kind` to `blog` for posts or `research` for papers.

All four tools share one query per IPv4 address or IPv6 `/64` every 60 minutes, with up to three results. Handshakes and discovery are free. Accepted queries count even if they fail. If rate limited, wait for the time in `Retry-After`.

[Local client with a personal key →](#quickstart)

<a id="mcp"></a>

## Local client with a personal key

Folkbench MCP is a lightweight, zero-dependency local **Model Context Protocol (MCP) server** (with **10 read-only tools**) plus **3 ready-to-use Agent Skills** that connect **Claude Code, Codex, Cursor, and VS Code** directly to [Folkbench](https://folkbench.com/en/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-home)'s daily measurements. Ask a question in chat and your agent autonomously compares 2–5 providers, estimates real token costs, checks direct consistency probes, and cites the exact snapshot version and source URL.

For historical data, comparisons, filters and detailed probes, use the local stdio client. Verify your email to get a free key with 500 calls per account per day.

```mermaid
flowchart LR
    A["AI Coding Agent<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp (local)<br/>stdio · JSON-RPC · zero deps"]
    C["Folkbench MCP API<br/>folkbench.com/api/mcp"]
    D["10 Read-Only Tools<br/>Digest · Rankings · Compare · Prices · Probes · Research"]

    A -- "local stdio (tool name & args only)" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "cited results with archive date & version" --> A
```

- **Zero third-party dependencies:** Runs `src/server.ts` straight on Node.js 22.18+ / 24 LTS—no `npm install`, no build step.
- **Strictly read-only:** Only queries published Folkbench archives—**never proxies inference, switches your routes, or triggers new tests**.
- **Key isolation:** Only requires a Folkbench MCP key; your model provider API keys stay in your local client.

<a id="comparison"></a>

## Live example: one prompt, verified comparison & cost math

> Use Folkbench to compare GPT-6.3 Astra on Modelflare and FluxLane. I'm planning 100 code reviews at ~100k input and 20k output tokens each—which group held up better, and how much does the total bill differ?

Your agent automatically pulls the same measurement window and runs the math:

**Example reply** · Based on the [December 21, 2026 archive](https://folkbench.com/data/v1/daily/2026-12-21.json), **Modelflare scored 14.10 percentage points higher on stability**, while FluxLane posted higher availability. At that day's rates, 100 reviews come out about **¥0.06 cheaper** on Modelflare.

| Provider and group | Samples | Availability | Stability | Est. cost (100 runs) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/en/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-modelflare) · `openai-first-topup` | 157 | 98.09% | 95.45% | ¥15.94 |
| [FluxLane](https://folkbench.com/en/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81.35% | ¥16.00 |

<details>
<summary>Inspect underlying tool arguments, calculation details, and probe results</summary>

Both [GPT-6.3 Astra](https://folkbench.com/en/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-model) groups share the same 24-hour window: December 20, 13:00 to December 21, 13:00 UTC. Rates below are in CNY per million tokens:

| Rank | Provider | Input | Output | Probe matches / comparable |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0.7968 | 3.984 | 689 / 690 |
| 6 | FluxLane | 0.80 | 4.00 | No data |

100 runs total 10M input and 2M output tokens, calculated directly from unrounded rates (excluding cache discounts, retries, and extra fees):

- Modelflare: `10 × 0.7968 + 2 × 3.984 = ¥15.936`
- FluxLane: `10 × 0.80 + 2 × 4.00 = ¥16.00`

The Modelflare direct probe ran at 00:15 UTC on December 21; this archive has no comparable direct probe for that FluxLane group.

- Snapshot: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Reproducible `compare_relays` arguments (after 30 days, verify via the archive JSON above; for recent dates, call `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

### More prompts you can hand to your agent

| Goal | Copy into your assistant | Tools the agent calls |
| :--- | :--- | :--- |
| Browse daily coverage | Check the latest Folkbench report for Claude models with real measurements. Once I pick one, compare each group's sample count, availability, and stability with source links. | `get_daily_digest` → `get_model_rankings` |
| Estimate token costs | Pull GPT-6.3 Astra input/output rates on Folkbench and estimate 100k input + 20k output tokens per run, grouped by currency (skip any missing prices). | `get_prices` |
| Compare Gemini latency | Find Gemini models with measurements on Folkbench, then compare time to first token, sample sizes, and observation windows on the current board. | `get_daily_digest` → `get_model_rankings` |
| Inspect direct probes | Look up direct probe records on Folkbench for a specific provider, model, and group—show match count, sample size, timestamp, and let me know if there's no data. | `get_integrity` |
| Search research papers | Search Folkbench research on reasoning effort and give me the publication dates, key takeaways, and original links. | `search_content` |

<a id="quickstart"></a>

## 60-second setup

**[Download ZIP](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Create a free key](https://folkbench.com/en/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-keys#keys)**　|　Client configs: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. Get the code & MCP key (no `npm install`)

Requires **Node.js 22.18+ or 24 LTS**. Clone the repo (or download and unzip):

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

Next, [sign up on Folkbench](https://folkbench.com/register?lang=en&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-register), verify your email, create a key under **Personal dashboard → Access keys** (shown once), and export it as `FOLKBENCH_MCP_KEY` in the environment that launches your client.

### 2. Connect your client

Replace the sample path with your absolute path to `folkbench-mcp/src/server.ts` (see the [client configuration guide](docs/clients.md#setup) for Cursor and VS Code):

**Claude Code** (`.mcp.json`)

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

**Codex** (`~/.codex/config.toml` · [Codex MCP docs](https://developers.openai.com/codex/mcp/))

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. Restart & verify

Restart your client, open a fresh chat, and try:

> "Check the latest Folkbench daily report—which Claude models have live measurements, how many providers are covered for each, and what's the archive date and source?"

<a id="tools"></a>

## 10 built-in read-only MCP tools

Once connected, your client discovers all 10 tools automatically and invokes them on demand:

| Category | Tool | What it gives your agent |
| :--- | :--- | :--- |
| **Daily & snapshots** | `get_daily_digest` | Latest or dated daily report: model coverage, newly listed relays, and recent articles (up to 5 measured relays with `model_id`). |
| | `list_snapshots` | Published archive dates and snapshot versions over the last 30 Beijing calendar days. |
| **Model and provider search** | `search_models` | Resolve names and aliases to exact model IDs, keeping versions separate. |
| | `find_relays` | Filter measured groups by availability, time to first token, security or budget. Supply input and output token counts to estimate cost. |
| **Rankings & compare** | `get_model_rankings` | Measured groups for a model with sample sizes, availability, stability, latency, and estimated session cost. |
| | `compare_relays` | Side-by-side comparison of 2–5 providers for one exact model while preserving original ranking positions. |
| **Stations & pricing** | `get_station` | Provider lookup by name or slug: listed models, groups, data security tier, and refund terms. |
| | `get_prices` | Official reference pricing alongside group quotes, including units, currency, and dates. |
| **Probes & research** | `get_integrity` | Dated direct-probe records for a specific station, model, protocol, and group. |
| | `search_content` | Choose a `kind` for up to three titles, summaries, dates and original links per page. Set `locale` for language and `query` for keywords. Omit `kind` to search blog posts and research together. |

<a id="skills"></a>

## 3 ready-to-use Agent Skills

In addition to raw MCP tools, this repo ships 3 workflow skills following the Agent Skills spec—teaching your agent to align dates, separate currencies, and cite sources cleanly.

**One-command install:**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

Or copy any skill folder (including `SKILL.md`) into your client's skills directory: [Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Skill | Best for | Example prompt |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | Diffing the last two daily reports to catch availability swings | "Compare the last two daily reports—which groups saw notable availability changes?" |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | Calculating cost & stability tradeoffs for your own daily token volume | "Compare these two groups at 1M input and 200k output tokens per day." |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | Find and cite blog posts, papers or news briefs | “Summarize the three latest Folkbench news briefs in English with dates and links.” |

## Folkbench web & FAQ

Prefer browsing in the browser or testing an endpoint you already use?

[Rankings](https://folkbench.com/en/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-rankings) · [Compare providers](https://folkbench.com/en/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-compare) · [Model checks](https://folkbench.com/en/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-arena) · [Quick test](https://folkbench.com/en/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-quick-test) · [Research](https://folkbench.com/en/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-research)

<details>
<summary>Explore the Folkbench web directory, rankings, and methodology</summary>

| What you want to check | Where to go |
| :--- | :--- |
| Which providers carry the exact model I need? | [Directory](https://folkbench.com/en/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-stations) · [Compare relays](https://folkbench.com/en/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-compare) |
| Do long coding runs stay up? How fast is first-token latency? | [Stability](https://folkbench.com/en/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-stability) · [Latency](https://folkbench.com/en/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-latency) |
| What will a real coding session actually cost? | [Session cost](https://folkbench.com/en/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-cost) |
| How does Folkbench check for model degradation or substitution? | [Model checks](https://folkbench.com/en/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-arena) · [Methodology](https://folkbench.com/en/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-methods) |
| Where are the full benchmark write-ups and experiments? | [Blog](https://folkbench.com/en/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-blog) · [Research](https://folkbench.com/en/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-research) · [Research site](https://research.folkbench.com/) |

Run a [quick test](https://folkbench.com/en/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-quick-test) to check an endpoint you already use—guests get 2 checks/day, and [signing up](https://folkbench.com/register?lang=en&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-register) raises that to 5/day plus lets you inspect your endpoint's model list (separate quota from MCP).

</details>

<details>
<summary>FAQ & free usage limits</summary>

**Should I just pick #1 on the leaderboard?**
Check the exact model and pricing group first. For long-running agent loops, prioritize stability and sample size; for interactive chat, focus on time to first token. Use `compare_relays` to line up 2–5 providers on the same date and `get_prices` to double-check current rates.

**Can the MCP server prove whether a relay is downgrading or swapping models?**
It returns published direct-probe records for a given provider, model, group, and protocol—a single response or match rate alone isn't definitive proof. To test your own live endpoint, use the website's quick test and keep provider API keys out of chat.

**Is this the same report posted in Telegram?**
The Telegram group rotates through featured models at 10:00 and 18:00 Beijing time. MCP reads the [daily archive](https://folkbench.com/data/v1/daily.json) on demand for whichever model you ask about. Archives publish at 20:30 Beijing time (keeping the previous snapshot if nothing changed or a run fails—see [published dates](https://folkbench.com/data/v1/history.json)). MCP never reads or posts group messages.

**How should I cite or interpret a comparison?**
Include Folkbench, the archive date, snapshot version, and source URL. Measured tables only include published routes with measured availability and at least 3 samples; quote-only entries appear separately in price lookups. Published ranking order may include commercial or editorial placement, so always verify the model, group, time window, currency, and units—missing fields stay blank.

**Pricing & rate limits**
The initial release is free and counted separately from website quick tests:
- Up to **3 active keys** per verified account, sharing **30 calls/min, 500 calls/day, and 3 concurrent calls** (daily quota resets at midnight Beijing time).
- Handshakes and tool discovery are free; accepted tool calls count toward quota even if execution fails.
- The dashboard keeps 30 days of call metadata and never stores query arguments or responses.

</details>

### Community & license

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench blog](https://folkbench.com/en/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-blog)

Found a bug? Open an issue with your client version, model, archive date, and steps to reproduce (strip out any keys or personal info first).

Source code and skills are licensed under [Apache-2.0](LICENSE); public snapshot data is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The Folkbench name, logo, brand artwork, and third-party assets remain reserved.

<p align="center"><b><a href="https://folkbench.com/en/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=en-footer">folkbench.com ↗</a></b></p>
