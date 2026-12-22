<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Daily reports, relay comparisons and Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/en/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Sponsors](#sponsors) · [Folkbench MCP](#mcp) · [Quick start](#quickstart)**

[简体中文](README.md) · **English** · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench · AI API Relay Benchmarks & Pricing

With third-party API relays for Claude, GPT, and Gemini, the exact same model can behave very differently depending on the provider and pricing tier—speed, long-run stability, and real session cost can swing dramatically. [Folkbench](https://folkbench.com/en/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-home) benchmarks these relays every day across availability, latency, pricing, and model consistency. Browse the rankings on the site, test your own endpoint, or connect [Folkbench MCP](#mcp) to compare routes and run cost estimates straight from your coding assistant.

[Rankings](https://folkbench.com/en/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-rankings) · [Compare providers](https://folkbench.com/en/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-compare) · [Model checks](https://folkbench.com/en/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-arena) · [Quick test](https://folkbench.com/en/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-quick-test) · [Research](https://folkbench.com/en/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-research)

<details>
<summary>Jump straight to what you need: directory, rankings, tests & research</summary>

| What you want to check | Where to go |
| :--- | :--- |
| Which providers carry the exact model I need? | [Directory](https://folkbench.com/en/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-stations) · [Compare relays](https://folkbench.com/en/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-compare) |
| Do long coding runs stay up? How fast is first-token latency? | [Stability](https://folkbench.com/en/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-stability) · [Latency](https://folkbench.com/en/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-latency) |
| What will a real coding session actually cost? | [Session cost](https://folkbench.com/en/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-cost) |
| How does Folkbench check for model degradation or substitution? | [Model checks](https://folkbench.com/en/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-arena) · [Methodology](https://folkbench.com/en/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-methods) |
| Where are the full benchmark write-ups and experiments? | [Blog](https://folkbench.com/en/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-blog) · [Research](https://folkbench.com/en/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-research) · [Research site](https://research.folkbench.com/) |

Want to check an endpoint you already use? Run a [quick test](https://folkbench.com/en/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-quick-test) on the site—guests get 2 checks a day, and [signing up](https://folkbench.com/register?lang=en&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-register) raises that to 5 a day plus lets you inspect the model list exposed by your endpoint. Web checks and MCP queries have separate quotas.

</details>

<a id="sponsors"></a>

## Sponsors

These providers help fund Folkbench's daily testing and operations. Descriptions and offers are supplied by each sponsor (check their sites for current terms, and note that links may earn us a commission). Sponsored listings are completely separate from measured rankings.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_en"><b>Modelflare</b></a> is an AI gateway operated by U.S.-registered Havenbyte LLC, offering 80+ models—including GPT, Claude, Gemini, Grok, and image/video generation—on a single platform, with global business and enterprise partnerships welcome.</p>
<p><b>Cache hit-rate guarantee:</b> Select OpenAI Price Priority, Stable, and Premium groups guarantee 65%, 75%, or 85% daily cache hit rates respectively. If eligible traffic falls below target, Modelflare automatically credits the difference to your usage dashboard after settlement.</p>
<p><b>Special rates:</b> A single US$20 top-up unlocks the 0.015× GPT special-rate group, and a single US$50 top-up unlocks the 0.1× Claude special-rate group. Sign up via <a href="https://folkbench.com/go/modelflare?source=readme_en">this exclusive link</a> for US$0.25 in trial credit.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_en"><b>FluxLane</b></a><br>An API gateway built for developer teams using GPT, Claude, Gemini, DeepSeek, and GLM, featuring policy routing, multi-route failover, and model test reports. Companies and universities in China can request contracts, invoices, and bank transfers. Rates start at 0.1×, with US$2 in trial credit for new users.</td>
</tr>
</table>

Interested in sponsoring? Visit [Vendor Join](https://folkbench.com/en/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-sponsors) to learn about the Advanced plan and README sponsorship slots (published after review).

<a id="mcp"></a>

## Folkbench MCP

Connect Folkbench to **Claude Code, Codex, Cursor, or VS Code** so you can check daily benchmarks, compare providers side by side, estimate real token spend, or pull up Folkbench research right inside chat—every number comes with its archive date and source link.

It is a lightweight, open-source MCP server that runs locally over stdio with zero third-party dependencies, and it is **strictly read-only**: it only queries published Folkbench data—it never proxies model inference, switches your routes, or triggers new probes. All you need is a Folkbench MCP key; your model provider API keys stay in your local client.

<a id="comparison"></a>

> Use Folkbench to compare GPT-6.3 Astra on Modelflare and FluxLane. I'm planning 100 code reviews at ~100k input and 20k output tokens each—which group held up better, and how much does the total bill differ?

**Example reply** · Based on the [December 21, 2026 archive](https://folkbench.com/data/v1/daily/2026-12-21.json), **Modelflare scored 14.10 percentage points higher on stability**, while FluxLane posted higher availability. At that day's rates, 100 reviews come out about **¥0.06 cheaper** on Modelflare.

| Provider and group | Samples | Availability | Stability | Est. cost (100 runs) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/en/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-modelflare) · `openai-first-topup` | 157 | 98.09% | 95.45% | ¥15.94 |
| [FluxLane](https://folkbench.com/en/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81.35% | ¥16.00 |

<details>
<summary>See calculation details, published ranks, and probe results</summary>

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

<a id="quickstart"></a>

### Quick start

**[Download source](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Create a key](https://folkbench.com/en/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-keys#keys)**　|　Client configs: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **Create an MCP key:** [Sign up on Folkbench](https://folkbench.com/register?lang=en&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-register), verify your email, and generate a key under **Personal dashboard → Access keys** (the full key is only shown once, so save it right away).
2. **Download and set the environment variable:** You'll need Node.js 22.18+ (or 24 LTS). Download and unpack the repo—**no `npm install` or build step required**. Export your key as `FOLKBENCH_MCP_KEY` in the environment that launches your client.
3. **Add it to your client:** Follow the [client configuration guide](docs/clients.md#setup) and point `args` to your local absolute path. For [Codex](https://developers.openai.com/codex/mcp/), add this block to `~/.codex/config.toml`:

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **Restart and try a prompt:** Restart your client, open a fresh chat, and ask:
   > "Check the latest Folkbench daily report—which Claude models have live measurements, how many providers are covered for each, and what's the archive date and source?"

### Prompts you can try right away

| Goal | Copy into your assistant |
| :--- | :--- |
| Browse the daily report | Check the latest Folkbench report for Claude models with real measurements. Once I pick one, compare each group's sample count, availability, and stability with source links. |
| Estimate token costs | Pull GPT-6.3 Astra input/output rates on Folkbench and estimate 100k input + 20k output tokens per run, grouped by currency (skip any missing prices). |
| Compare Gemini latency | Find Gemini models with measurements on Folkbench, then compare time to first token, sample sizes, and observation windows on the current board. |
| Inspect direct probes | Look up direct probe records on Folkbench for a specific provider, model, and group—show match count, sample size, timestamp, and let me know if there's no data. |
| Search research papers | Search Folkbench research on reasoning effort and give me the publication dates, key takeaways, and original links. |

<a id="tools"></a>

<details>
<summary>8 built-in read-only tools</summary>

| Tool | What it does |
| :--- | :--- |
| `get_daily_digest` | Fetches the latest or a dated daily report: model coverage, newly listed relays, and recent articles (returns up to 5 measured relays when given a `model_id`). |
| `get_station` | Looks up a provider by name or slug—listed models, groups, data security tier, and refund terms. |
| `get_model_rankings` | Returns measured groups for a model with sample counts, availability, stability, latency, and estimated session cost. |
| `compare_relays` | Compares 2–5 providers side by side for one exact model while preserving original ranking positions. |
| `get_integrity` | Reads dated direct-probe records for a specific station, model, protocol, and group. |
| `get_prices` | Compares official reference pricing with provider group rates, including units, currency, and timestamps. |
| `list_snapshots` | Lists published archive dates and snapshot versions over the last 30 Beijing calendar days. |
| `search_content` | Searches Folkbench blog posts and research papers by keyword and language, returning summaries and source links. |

</details>

<a id="skills"></a>

### 3 optional Agent Skills

Want repeatable workflows for daily diffs, cost math, or research citations? Drop any folder below (keeping its `SKILL.md`) into your client's skills directory:

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md) — Diff the last two daily reports to spot noticeable availability swings
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md) — Estimate daily cost gaps for your own token volume (e.g., 1M input / 200k output per day)
- [**folkbench-research**](skills/folkbench-research/SKILL.md) — Find and cite Folkbench studies on topics like reasoning effort

<details>
<summary>FAQ & usage limits</summary>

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
