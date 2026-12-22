<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · 日报、对比与 Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[中转站选型指南](docs/ai-api-relays.md) · [赞助站点](#sponsors) · [Folkbench MCP](#mcp) · [快速配置](#quickstart)**

**简体中文** · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench · AI 中转站实测与比价

用 Claude、GPT、Gemini 的第三方 API 中转站时，哪怕是同一个模型，换一家站或换一个计费分组，速度、长任务稳定性和真实花费都可能差出一大截。[Folkbench](https://folkbench.com/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-home) 每天持续实测各家中转站的可用率、延迟、价格和模型一致性。你可以直接在官网翻榜、测自己手里的线路，也可以把 [Folkbench MCP](#mcp) 接进编程助手，聊着天就把站比了、把账算了。

[中转站排行榜](https://folkbench.com/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-rankings) · [按需求选站](https://folkbench.com/recommend?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-recommend) · [两站对比](https://folkbench.com/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-compare) · [降智监控](https://folkbench.com/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-arena) · [快速检测](https://folkbench.com/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-quick-test) · [研究](https://folkbench.com/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-research)

<details>
<summary>按场景直达：选站、查榜、检测与研究</summary>

| 你想了解什么 | 直达入口 |
| :--- | :--- |
| 哪些站提供我要的模型？ | [中转站目录](https://folkbench.com/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-stations) · [两站对比](https://folkbench.com/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-compare) |
| Claude Code 配哪家中转站合适？ | [按模型和偏好选站](https://folkbench.com/recommend?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-recommend) · [Claude 分组实测](docs/ai-api-relays.md#claude) |
| 跑长任务稳不稳？首字响应有多快？ | [稳定性榜](https://folkbench.com/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-stability) · [响应速度榜](https://folkbench.com/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-latency) |
| Codex 中转哪家更划算？ | [会话成本榜](https://folkbench.com/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-cost) · [GPT 比价算例](#comparison) |
| Gemini 线路目前有哪些实测数据？ | [查看 Gemini 实测样本](docs/ai-api-relays.md#gemini) |
| 怎么判断有没有被暗中降智？ | [降智监控](https://folkbench.com/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-arena) · [评测方法](https://folkbench.com/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-methods) |
| 想看深度实验与数据复盘？ | [博客](https://folkbench.com/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-blog) · [研究论文](https://folkbench.com/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-research) · [研究站](https://research.folkbench.com/) |

想顺手测一下自己正在用的接口，可以直接打开官网的[快速检测](https://folkbench.com/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-quick-test)：免登录每天能测 2 次，[注册并登录](https://folkbench.com/register?lang=zh-CN&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-register)后每天 5 次，还能直接拉取你接口下的可用模型列表。

</details>

<a id="sponsors"></a>

## 赞助站点

以下赞助站点支持了 Folkbench 的日常实测与运维。介绍与优惠由各站提供、具体活动以对方官网为准，部分链接含返佣；赞助展示与实测榜单完全独立，互不影响。

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme"><b>Modelflare</b></a> 由美国注册公司 Havenbyte LLC 运营，单平台覆盖 80+ 模型，包含 GPT、Claude、Gemini、Grok 及图片、视频生成模型，支持全球商业伙伴与企业合作。</p>
<p><b>缓存命中率保障</b>：部分 OpenAI 价格优先、稳定及高级分组分别承诺 65%、75%、85% 的每日缓存命中率。符合条件的请求若未达标，平台会按差额自动补偿，结算后可在用量面板查看明细。</p>
<p><b>特惠分组</b>：单笔充值 US$20 解锁 0.015 倍费率 GPT 特惠分组，单笔充值 US$50 解锁 0.1 倍费率 Claude 特惠分组。通过<a href="https://folkbench.com/go/modelflare?source=readme">专属链接注册</a>另赠 US$0.25 体验额度。</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="智流 FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme"><b>智流 FluxLane</b></a><br>面向开发者与团队的 AI API 网关，支持 GPT、Claude、Gemini、DeepSeek 与 GLM，提供策略路由、多线路容灾及模型能力检测报告，支持企业与高校签合同、对公转账及开票。部分线路低至 0.1 倍，新用户可领 US$2 体验额度。</td>
</tr>
</table>

想合作展示赞助位？前往[站长入驻](https://folkbench.com/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-sponsors)了解高级套餐或单独赞助方案（审核通过后上线）。

<a id="mcp"></a>

## Folkbench MCP

把 Folkbench 接进 **Claude Code、Codex、Cursor 或 VS Code** 之后，不用切浏览器翻表，在对话框里就能直接查每日实测、对比几家站点、按自己的 token 用量算总账，或者翻 Folkbench 的研究文章——每条结果都会附带归档日期和来源链接。

它是一个运行在本机的轻量开源 MCP Server（stdio 模式、零第三方依赖），**全程只读**：只查询 Folkbench 公开实测数据，不会替你发模型请求，也不会动你的线路配置。接入只需要一把 Folkbench MCP 密钥，你的模型 API Key 照旧留在本地客户端里，不需要交给它。

<a id="comparison"></a>

> 用 Folkbench 对比一下 Modelflare 和智流 FluxLane 的 GPT-6.3 Astra。我准备跑 100 次代码审查，每次大概 10 万输入、2 万输出 tokens，哪家更稳？总价差多少？

**对话返回示例**：按 [2026 年 12 月 21 日的实测归档](https://folkbench.com/data/v1/daily/2026-12-21.json)，**Modelflare 的稳定性高出 14.10 个百分点**，智流 FluxLane 的可用率更高；按当天报价跑完 100 次，两组总花费只差约 **¥0.06**。

| 中转站与分组 | 样本数 | 可用率 | 稳定性 | 100 次估价 |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-example-modelflare) · `openai-first-topup` | 157 | 98.09% | 95.45% | ¥15.94 |
| [智流 FluxLane](https://folkbench.com/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81.35% | ¥16.00 |

<details>
<summary>展开看计算明细、原榜名次和探针记录</summary>

两组 [GPT-6.3 Astra](https://folkbench.com/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-example-model) 统计窗口一致，均为北京时间 12 月 20 日 21:00 至 21 日 21:00。下表单价单位为人民币 / 百万 tokens：

| 原榜名次 | 中转站 | 输入价 | 输出价 | 探针一致 / 可比次数 |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0.7968 | 3.984 | 689 / 690 |
| 6 | 智流 FluxLane | 0.80 | 4.00 | 暂无记录 |

100 次共 1,000 万输入、200 万输出 tokens，按原始单价直算（不含缓存折扣、失败重试与其他附加费用）：

- Modelflare：`10 × 0.7968 + 2 × 3.984 = ¥15.936`
- 智流 FluxLane：`10 × 0.80 + 2 × 4.00 = ¥16.00`

其中 Modelflare 的直连探针记录于北京时间 12 月 21 日 08:15；该期归档暂无智流 FluxLane 同分组的直连探针数据。

- 归档版本：`public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- 复现调用（`compare_relays`，超过 30 天可直接看上方归档 JSON，近期日期可用 `list_snapshots` 查询）：

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

**对比口径说明**

只有已公开发布、具备平台实测可用率且至少有 3 个样本的分组，才会进入实测对比表；仅收录了报价、尚无实测的分组会在查价时单独列出。榜单默认排序可能包含合作展示权重，做决策时建议直接核对同模型、同分组、同统计窗口下的实测指标、币种与计价单位，缺测项会留空。引用数据请注明 Folkbench、归档日期、版本号和来源链接。

</details>

<a id="quickstart"></a>

### 快速配置

**[下载源码](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [创建密钥](https://folkbench.com/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-keys#keys)**　｜　各客户端模板：[Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **拿一把 MCP 密钥**：[注册 Folkbench](https://folkbench.com/register?lang=zh-CN&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-register) 并验证邮箱，在个人控制台的[密钥管理](https://folkbench.com/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-keys#keys)里新建一把密钥（完整密钥只在创建时显示一次，记得顺手存好）。
2. **下载源码并配环境变量**：本机需要 Node.js 22.18+（或 24 LTS）。下载本仓库解压即可，**不用跑 `npm install`**。把密钥写进系统环境变量 `FOLKBENCH_MCP_KEY`，确保你的客户端启动时能读到。
3. **写进客户端配置**：参考[客户端配置模板](docs/clients.md)，把路径换成你本机的绝对路径。以 [Codex](https://developers.openai.com/codex/mcp/) 为例，把下面几行加进 `~/.codex/config.toml`：

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **重启验证**：重启客户端，新开一个对话直接问一句：
   > 「用 Folkbench 查最新一期日报，看看现在有哪些有实测数据的 Claude 模型，各有几家站，顺便附上日期和来源。」

### 平时可以直接这样问

| 场景 | 复制给 AI 助手 |
| :--- | :--- |
| 逛日报 | 用 Folkbench 看下最新一期日报里，有实测数据的 Claude 模型有哪些？我选一个你再帮我列各家分组的样本数、可用率和稳定性。 |
| 算总成本 | 用 Folkbench 查下 GPT-6.3 Astra 各家分组的输入输出单价，按每次 10 万输入、2 万输出估算总价，分币种列出来，没报价的跳过。 |
| 比响应速度 | 用 Folkbench 看看目前哪些 Gemini 模型有实测，帮我对比一下各家分组的首字延迟和样本数，标清楚测量时间。 |
| 查防降智探针 | 用 Folkbench 查一下某家中转站某个分组的直连探针记录，看看一致次数、样本数和最近检测时间，没测过就直说。 |
| 翻研究报告 | 用 Folkbench 搜一下关于推理强度（Reasoning Effort）的研究文章，给我发布日期、核心结论和原文链接。 |

<a id="tools"></a>

<details>
<summary>查看内置的 8 个只读工具</summary>

| 工具 | 能做什么 |
| :--- | :--- |
| `get_daily_digest` | 读取最新或指定日期的日报：模型覆盖、新收录站点与新文章；传 `model_id` 时最多返回 5 家实测站点。 |
| `get_station` | 按站名或短标识查站点详情，包括模型分组、数据安全等级和退款说明。 |
| `get_model_rankings` | 查某个模型的实测分组列表，含样本数、可用率、稳定性、延迟与参考会话成本。 |
| `compare_relays` | 横向对比同一模型下 2–5 家站的分组表现，并保留原榜名次。 |
| `get_integrity` | 查指定站点、模型、分组及协议的直连探针记录（一致次数、可比次数与检测时间）。 |
| `get_prices` | 对照官方参考价与各站分组报价，区分输入/输出、币种、计价单位和记录日期。 |
| `list_snapshots` | 列出最近 30 个北京时间自然日内已发布的归档日期与版本号。 |
| `search_content` | 按关键词和语言检索 Folkbench 博客与研究报告，返回摘要和原文链接。 |

</details>

<a id="skills"></a>

### 3 个可选 Agent Skills

想让助手按固定套路做对比或复盘，可以直接把下面对应的整个文件夹（保留里面的 `SKILL.md`）丢进客户端的 Skills 目录：

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md) — 对比最近两期日报，快速挑出可用率波动明显的分组
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md) — 按你的日均 token 用量（如每日 100 万输入、20 万输出）算清两组总费用差
- [**folkbench-research**](skills/folkbench-research/SKILL.md) — 按主题检索 Folkbench 研究论文，按时间整理并附原文引用

<details>
<summary>常见问题与额度说明</summary>

**怎么保证对比的两家站用的是同一天的数据？**
先用 `list_snapshots` 选一个已发布的归档日期，从当天日报拿到准确的 `model_id`，再把同一个日期和模型 ID 传给 `compare_relays`（支持 2–5 家站的短标识）和 `get_prices`。其中查价接口也会一并列出尚无实测数据的纯报价分组。

**能不能查某一天历史的探针记录？**
`get_integrity` 只返回当前公开的最新探针记录，不支持传日期。如果想回看历史某天，可以用 `get_model_rankings` 指定已发布的日期，查看当天各分组附带的探针结果和测量时间；缺失记录会留空。

**MCP 读到的日报和 Telegram 群里发的一样吗？**
群里是在北京时间 10:00 和 18:00 轮换推送某个模型；MCP 则是按需读取[每日归档](https://folkbench.com/data/v1/daily.json)，你可以自己挑任意模型来查。归档每天 20:30 尝试更新，若内容无变化或发布失败会沿用上一版（实际日期见[历史索引](https://folkbench.com/data/v1/history.json)）。MCP 不会读取群消息，也不会主动推送。

**收费吗？调用额度怎么算？**
MCP 首期免费，与官网快速检测额度分开计算：
- 每个已验证邮箱的账号最多持有 **3 把**有效密钥，共享 **30 次/分钟、500 次/天、3 路并发**额度，北京时间零点重置。
- 握手和工具发现不扣额度；工具查询一旦受理即计一次（含执行失败的调用）。
- 控制台保留最近 30 天的调用记录，但不保存你的查询参数和返回内容。

</details>

### 社区与开源许可

[Telegram 交流群](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 群 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench 博客](https://folkbench.com/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-blog)

遇到问题欢迎提 Issue，顺手带上客户端版本、查询的模型与归档日期以及复现步骤（记得把密钥和个人信息删干净）。

本仓库代码与 Skills 基于 [Apache-2.0](LICENSE) 协议开源；公开快照数据采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 协议引用；Folkbench 名称、标识、品牌视觉及第三方素材保留相应权利。

<p align="center"><b><a href="https://folkbench.com/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=zh-cn-footer">folkbench.com ↗</a></b></p>
