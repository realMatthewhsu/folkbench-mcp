<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Daily reports, relay comparisons and Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/en/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Sponsors](#sponsors) · [Folkbench MCP](#mcp) · [Set up MCP](#quickstart)**

[简体中文](README.md) · **English** · [日本語](README.ja.md) · [Español](README.es.md) · [Русский](README.ru.md)

</div>

# Folkbench · AI API benchmarks and pricing

[Folkbench](https://folkbench.com/en/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-home) benchmarks third-party API services that offer access to Claude, GPT and Gemini. Pick the exact model you use in Claude Code, Codex or your own application. Compare availability, stability, time to first token and prices for each provider’s service groups.

[Rankings](https://folkbench.com/en/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-rankings) · [Compare providers](https://folkbench.com/en/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-compare) · [Model checks](https://folkbench.com/en/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-arena) · [Quick test](https://folkbench.com/en/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-quick-test) · [Research](https://folkbench.com/en/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-research)

<details>
<summary>Explore the directory, benchmarks and methodology</summary>

| Question | Where to look |
| :--- | :--- |
| Who offers this model? | [Directory](https://folkbench.com/en/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-stations) · [Compare relays](https://folkbench.com/en/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-compare) |
| How well do long jobs hold up? How quickly do answers start? | [Stability](https://folkbench.com/en/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-stability) · [Latency](https://folkbench.com/en/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-latency) |
| What might a coding session cost? | [Session cost](https://folkbench.com/en/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-cost) |
| How does Folkbench check model behavior? | [Model checks](https://folkbench.com/en/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-arena) · [Methodology](https://folkbench.com/en/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-methods) |
| Where can I review the experiments? | [Blog](https://folkbench.com/en/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-blog) · [Research](https://folkbench.com/en/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-research) · [Research site](https://research.folkbench.com/) |

Use a [quick test](https://folkbench.com/en/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-quick-test) to check a route you already use. Guests get two checks per day. [Sign up and log in](https://folkbench.com/register?lang=en&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-register) for five daily checks and the option to retrieve the model list from your own endpoint. Website tests and MCP calls have separate limits.

</details>

<a id="sponsors"></a>

## Sponsors

These providers support Folkbench. They supplied the descriptions and offers below. Check their current terms before buying. Links may earn us a commission. Paid placements are separate from measured rankings.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_en"><b>Modelflare</b></a> is a reliable AI gateway operated by Havenbyte LLC, a U.S.-registered company. Access 80+ models through one platform, including GPT, Claude, Gemini, Grok, and image and video generation models. We welcome business partnerships and enterprise inquiries worldwide.</p>
<p><b>Cache hit-rate guarantee:</b> Select OpenAI Price Priority, Stable, and Premium groups offer daily cache hit-rate guarantees of 65%, 75%, or 85%, depending on the group. If eligible requests fall short of the target, Modelflare credits the difference. Once settled, the credit appears in your usage dashboard.</p>
<p><b>Special rates:</b> A single US$20 top-up unlocks the GPT special-rate group with a 0.015× price multiplier. A single US$50 top-up unlocks the Claude special-rate group with a 0.1× price multiplier. Sign up through <a href="https://folkbench.com/go/modelflare?source=readme_en">this exclusive link</a> to receive US$0.25 in credits.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_en"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_en"><b>FluxLane</b></a><br>An API gateway for teams using GPT, Claude, Gemini, DeepSeek and GLM. Offers policy routing, failover and model test reports. Businesses and universities in China can request contracts, invoices and bank transfers. Rates start at 0.1×, with US$2 in trial credit for new users.</td>
</tr>
</table>

The Advanced plan includes a README sponsorship. [Register your service](https://folkbench.com/en/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-sponsors), save your Chinese and English descriptions and request publication. The team reviews and adds each listing by hand.

<a id="mcp"></a>

## Folkbench MCP

Ask **Claude Code, Codex, Cursor or VS Code** which route held up better and what it would cost for your workload. Folkbench MCP retrieves published measurements and prices. Your assistant can compare them, do the math and link the source.

<a id="comparison"></a>

> Use Folkbench to compare GPT-6.3 Astra on Modelflare and FluxLane. I need 100 code reviews, each with 100,000 input and 20,000 output tokens. Which group was more stable, and how much would the total cost differ?

**Example answer** · In the [December 21, 2026 measurements](https://folkbench.com/data/v1/daily/2026-12-21.json), **Modelflare scored 14.10 percentage points higher on stability**. FluxLane had higher availability. At the recorded prices, 100 reviews would cost about **¥0.06 less** on Modelflare.

| Provider and group | Samples | Availability | Stability | Cost for 100 reviews |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/en/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-modelflare) · `openai-first-topup` | 157 | 98.09% | 95.45% | ¥15.94 |
| [FluxLane](https://folkbench.com/en/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81.35% | ¥16.00 |

<details>
<summary>Check the calculation, published ranks and probe results</summary>

Both [GPT-6.3 Astra](https://folkbench.com/en/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-example-model) groups were measured from December 20 at 13:00 to December 21 at 13:00 UTC. Prices are in CNY per million tokens.

| Rank | Provider | Input | Output | Probe matches / comparable answers |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0.7968 | 3.984 | 689/690 |
| 6 | FluxLane | 0.80 | 4.00 | Unavailable |

The 100 reviews use 10 million input and 2 million output tokens. These estimates use unrounded rates and exclude cache discounts, retries and fees.

- Modelflare · `10 × 0.7968 + 2 × 3.984 = ¥15.936`
- FluxLane · `10 × 0.80 + 2 × 4.00 = ¥16.00`

The Modelflare probe was measured at 00:15 UTC on December 21. The archive contains no comparable direct probe for this FluxLane group.

Snapshot `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`

Pass these arguments to `compare_relays`. After 30 days, use the archive link above to check the example. For recent results, pick a date with `list_snapshots`.

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

### Quick start

**[Download source](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Create a key](https://folkbench.com/en/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-keys#keys)**

[Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. [Register with Folkbench](https://folkbench.com/register?lang=en&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-register), verify your email and open **Personal dashboard → Access keys** from the account menu. Create a key for this device and save it immediately. You will only see it once.
2. Download and extract the repository. Use Node.js 22.18+ or 24 LTS. No dependency installation or build is required. Set `FOLKBENCH_MCP_KEY` in the environment that launches your client.
3. Open the [client configuration guide](docs/clients.md#setup). Merge your client's template into your configuration and replace the sample path with an absolute path.
4. Restart your client and ask “Use the latest Folkbench report to list Claude models with measurements, the provider count for each, the archive date and the source.”

<details>
<summary>Codex · ~/.codex/config.toml</summary>

For [Codex](https://developers.openai.com/codex/mcp/), add this entry to `~/.codex/config.toml`.

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

The local process sends tool names and arguments to Folkbench and uses your personal key for authentication. Keep secrets out of chats, screenshots, issues and repositories. No model provider key is needed.

</details>

Folkbench MCP is an open-source Model Context Protocol server. It runs locally over stdio, reads published data and never forwards inference requests, changes your provider or starts a new test.

### More questions to ask

| Task | Try this prompt |
| :--- | :--- |
| Choose a provider for Claude Code | List Claude models with measured routes in the latest Folkbench report. Let me choose one, then compare sample sizes, availability and stability for each group on that date. Link the source. |
| Estimate Codex costs | Compare GPT-6.3 Astra prices on Folkbench for 100,000 input and 20,000 output tokens. Group estimates by currency and flag missing prices. |
| Compare Gemini API latency | Use Folkbench to find Gemini models with measurements. Let me pick one, then compare time to first token, sample size and observation window on the current board. Flag missing data. |
| Check model consistency | Ask me for the provider, model and group. Fetch the matching direct probes from Folkbench. Show agreements, comparable answers, timestamps and sources. Flag missing evidence. |
| Find research | Find Folkbench research on reasoning effort. Give me the date, summary and original link for each paper. |

<a id="tools"></a>

<details>
<summary>Eight read-only tools and their inputs</summary>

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

</details>

<a id="skills"></a>

### Optional Agent Skills

Place each selected folder, including `SKILL.md`, in your client's skills directory.

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md) — Compare coverage and availability across the last two published dates.
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md) — Compare prices for 1M input and 200k output tokens a day.
- [**folkbench-research**](skills/folkbench-research/SKILL.md) — Find and cite studies about reasoning effort.

<details>
<summary>FAQ and usage limits</summary>

**Does the first provider in a ranking fit my workload?** Check the exact model and group first. For long jobs, compare stability and sample sizes. For interactive work, check time to first token on the current board. Use `compare_relays` for two to five providers on the same date and `get_prices` to check their quotes.

**Can the server detect model substitution?** It retrieves published direct probes for a specific provider, model, group and protocol. A single answer or an agreement rate cannot prove substitution. Use the website's quick test for your own endpoint and keep provider keys out of chat.

**Is this the Telegram report?** The group posts a rotating model at 10:00 and 18:00 Beijing time. MCP summarizes the [daily archive](https://folkbench.com/data/v1/daily.json) on demand. Publication runs at 20:30. Unchanged data or a failed publication can leave the previous archive in place. Check [published dates](https://folkbench.com/data/v1/history.json). The tool never reads or posts group messages.

**How should I cite a comparison?** Include Folkbench, archive date, version and source URL. Measured results require published availability and at least three samples. Catalog-only entries are excluded from measured comparisons. Prices can include unmeasured offers. Published order may include commercial and editorial placement. Check each group's window and units. Missing data stays empty.

**How much can I use?** The first version is free. Three active keys per verified account share 30 calls a minute, 500 daily and three concurrent calls. Daily usage resets at midnight Beijing time. Handshakes and tool discovery are free. Accepted calls count even if execution fails. The dashboard keeps 30 days of call metadata and omits arguments and responses.

</details>

### Community and license

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench blog](https://folkbench.com/en/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=en-blog)

When reporting an issue, include your client version, model, archive date and steps to reproduce. Remove personal data and credentials.

Code and skills use [Apache-2.0](LICENSE). Public snapshots are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The Folkbench name, logo, brand artwork and third-party materials are excluded.

<p align="center"><b><a href="https://folkbench.com/en/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=en-footer">folkbench.com ↗</a></b></p>
