<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · 日报、对比与 Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[AI 中转站排行榜](https://folkbench.com/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-rankings) · [降智监控](https://folkbench.com/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-arena) · [注册 Folkbench](https://folkbench.com/register?lang=zh-CN&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-register) · [中转站选型指南](docs/ai-api-relays.md) · [MCP 安装与配置](#quickstart)**

**简体中文** · [English](README.en.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Русский](README.ru.md)

</div>

# 中转站排行榜与 API 价格对比 · Folkbench

[Folkbench](https://folkbench.com/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-home) 按型号评测 Claude、GPT 和 Gemini 的 API 中转站。公开榜单可以直接看，无需注册或安装软件。

**两条 GPT 线路的可用率都是 100%，跑一下午的编程任务，该选哪条？** 在[这次实测](#comparison)中，按输入 10 万、输出 2 万 tokens 估算，两组费用只差 ¥0.032，稳定性却相差 6.01 个百分点。

## AI 中转站推荐与评测

| 想解决的问题 | 从这里开始 |
| :--- | :--- |
| 哪些站点有我要的型号？ | [中转站目录](https://folkbench.com/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-stations) · [中转站对比](https://folkbench.com/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-compare) |
| Claude Code 中转站怎么选？ | [按模型和偏好选站](https://folkbench.com/recommend?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-recommend) · [Claude 分组实测](docs/ai-api-relays.md#claude) |
| 长任务容易中断吗？首字要等多久？ | [稳定性榜](https://folkbench.com/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-stability) · [响应速度榜](https://folkbench.com/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-latency) |
| Codex 中转站哪家便宜？ | [会话成本榜](https://folkbench.com/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-cost) · [GPT 比价算例](#comparison) |
| Gemini 中转站只有一家实测，能比吗？ | [查看 Gemini 实测样本](docs/ai-api-relays.md#gemini) |
| 中转站降智检测结果怎么看？ | [降智监控](https://folkbench.com/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-arena) · [评测方法](https://folkbench.com/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-methods) |
| 如何复查实验、阅读技术分析？ | [博客](https://folkbench.com/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-blog) · [研究论文](https://folkbench.com/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-research) · [研究站](https://research.folkbench.com/) |

想核对自己正在用的线路，可以在官网做[快速检测](https://folkbench.com/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-quick-test)。访客每天可测 2 次，[注册并登录 Folkbench](https://folkbench.com/register?lang=zh-CN&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-register) 后每天可测 5 次，还能读取自己接口提供的模型列表。

<a id="comparison"></a>

## GPT 中转站比价实例 · 可用率相同，稳定性差多少？

[2026 年 12 月 21 日的公开归档](https://folkbench.com/data/v1/daily/2026-12-21.json)里，[GPT-6.3 Astra](https://folkbench.com/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-example-model) 有 8 家中转站符合实测条件。以下取原榜第 2、3 名，分组名称沿用站点原文。

| 中转站与分组 | 可用率 | 样本 | 稳定性 | 探针一致数 | 输入 / 输出价¹ |
| :--- | ---: | ---: | ---: | ---: | ---: |
| #2 [AiCode](https://folkbench.com/services/aicode?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-example-aicode) · `018 OpenAI 不降智` | 100% | 48 | 84.81% | 19/30 | ¥1.44 / ¥7.20 |
| #3 [卡拉khala](https://folkbench.com/services/khala?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-example-khala) · `GPT 高速稳定组` | 100% | 47 | 90.82% | 19/30 | ¥1.60 / ¥8.00 |

¹ 人民币／百万 tokens。两组数据的统计窗口错开半小时。上表只代表这次归档。

假设一次工作要输入 10 万、输出 2 万 tokens，按表中单价计算，AiCode 为 `0.1 × 1.44 + 0.02 × 7.20 = ¥0.288`，卡拉khala 为 `0.1 × 1.60 + 0.02 × 8.00 = ¥0.320`。估价未计入缓存折扣、重试和其他费用。

**两条线路的价差是 ¥0.032，稳定性相差 6.01 个百分点。** 如果长任务中断一次就得从头再来，值得用同一份任务在两组上各试几次，记录完成次数和实际扣费。仅看 100% 的可用率，发现不了这个差别。

两组探针各有 19 次可比作答与参考答案一致，分母都是 30。仅凭这个比例无法判断模型是否被替换。可以到[降智监控](https://folkbench.com/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-arena)核对测量条件。

<details>
<summary>查看归档版本和统计时段</summary>

归档版本 `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`

| 分组 | 统计时段（北京时间） | 探针测量时间（北京时间） |
| --- | --- | --- |
| AiCode | 12 月 20 日 20:30 至 21 日 20:30 | 12 月 20 日 23:32 |
| 卡拉khala | 12 月 20 日 21:00 至 21 日 21:00 | 12 月 20 日 22:19 |

</details>

**怎么判断数据是否适合比较？**

实测表只列已发布、非仅收录、具有平台实测可用率且至少 3 个样本的线路。归档原序可能包含合作档位和运营加权。比较时核对模型、分组、窗口、币种和单位，缺测留空。价格查询可以单独列出尚无实测的报价。引用请注明 Folkbench、日期、版本和来源链接。

<a id="quickstart"></a>

## MCP Server

[Folkbench MCP](docs/clients.md) 是一个在本机运行的模型上下文协议（Model Context Protocol）服务器。它通过 stdio 连接客户端，提供 [8 个只读工具](#tools) 和 [3 个可选 Agent Skills](#skills)。你可以查日报、价格和研究原文。它只读已发布的数据，不转发模型请求，也不发起检测。

**[Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code) · [English setup guide](README.en.md#quickstart)**

### MCP 安装与配置

1. [注册 Folkbench](https://folkbench.com/register?lang=zh-CN&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-register) 并验证邮箱。在个人控制台打开[密钥管理](https://folkbench.com/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-keys#keys)，为当前设备创建密钥。完整密钥只显示一次。
2. 准备 Node.js 22.18+ 或 24 LTS。下载本仓库并解压，无需安装第三方依赖。将密钥存入本机环境变量 `FOLKBENCH_MCP_KEY`，确保客户端启动时能读取它。
3. 选择对应的[客户端配置模板](docs/clients.md)，把示例路径换成本机的绝对路径，合并到已有配置中。
4. 重启客户端，在新会话里问「用 Folkbench 的 `list_snapshots` 查最近一次发布的日期，再查当天的日报，列出有实测的 Claude 型号并附上来源」。

以 [Codex](https://developers.openai.com/codex/mcp/) 为例，将以下内容合入 `~/.codex/config.toml`。

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

本地进程只向 Folkbench 发送工具名称和参数。通过环境变量读取的个人密钥仅用于向 Folkbench 鉴权。**不用提供模型服务商的 API Key。** 不要把任何密钥发到聊天、Issue、截图或 Git 仓库。

### MCP 调用示例

| 想解决的问题 | 复制给 AI 助手 |
| :--- | :--- |
| 查日报 | 用 Folkbench 列出最近一期日报里有实测的 Claude 型号。等我选定型号，再按同一归档日期列出各站分组、样本数、可用率和稳定性，附原榜链接。 |
| 估算成本 | 用 Folkbench 比较 GPT-6.3 Astra 各组的输入价和输出价。按输入 10 万、输出 2 万 tokens 估算费用，分币种列出，缺价的不估算。 |
| 比较响应速度 | 用 Folkbench 找出有实测的 Gemini 型号。让我选一个，再查当前榜单，对比各组的首字延迟和样本数，注明测量时段，缺测的留空。 |
| 核对探针 | 先问我站名、型号和分组，再用 Folkbench 查这组的直连探针，列出一致次数、可比次数、测量时间和来源。没有对应记录就说明缺测。 |

<details>
<summary>用 compare_relays 复查上面的 GPT 算例</summary>

调用 `compare_relays` 时使用以下参数。日期超过 30 天后，可从上方归档链接复核，查询新数据请用 `list_snapshots` 选择实际发布的日期。

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["aicode","khala"]}
```

</details>

<a id="tools"></a>

### 8 个只读 MCP 工具

| 工具 | 适用场景 |
| :--- | :--- |
| `get_daily_digest` | 查最新或指定日期的型号覆盖、新收录站点和文章。传入 `model_id` 时列出至多五家实测站点。 |
| `get_station` | 用站名或短标识查询站点、模型分组、数据安全等级和退款条件。 |
| `get_model_rankings` | 查某个型号的实测分组、样本、可用率、稳定性、延迟和参考会话成本。 |
| `compare_relays` | 对比同一型号下两到五家站的分组表现，保留原榜名次。 |
| `get_integrity` | 查同一站点、型号、分组及直连协议的探针一致数、可比次数和时间。 |
| `get_prices` | 核对官方参考价和分组报价，区分输入、输出、计价单位及记录日期。 |
| `list_snapshots` | 列出最近 30 个北京时间自然日中已发布的归档日期和版本。 |
| `search_content` | 按关键词和语言检索 Folkbench 博客与研究论文，返回摘要和原文链接。 |

<a id="skills"></a>

### 3 个可选 Agent Skills

将所需的完整目录放入客户端的技能目录，保留其中的 `SKILL.md`。

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md)　「比较最近两期日报，哪些分组的可用率变化值得注意？」
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md)　「每天输入 100 万、输出 20 万 tokens，这两组的费用差多少？」
- [**folkbench-research**](skills/folkbench-research/SKILL.md)　「找出 Folkbench 关于推理强度的研究，按发布日期列出原文。」

### MCP 常见问题

**怎么对比同一日期的两家站？**

用 `list_snapshots` 选一个已发布的日期，从当天日报取准确的型号 ID。把相同的日期和型号传给 `compare_relays` 与 `get_prices`。前者需要两到五家站的短标识，后者还可能返回只有报价的分组。

**可以指定日期查看探针结果吗？**

`get_integrity` 只查当前公开记录，不接受日期。查历史时，用 `get_model_rankings` 指定已发布的日期，核对当日分组附带的探针和测量时间。缺失的数据留空。

**MCP 日报和 Telegram 群里发的一样吗？**

群日报在北京时间 10:00 和 18:00 轮换选取型号。MCP 按需读取[每日归档](https://folkbench.com/data/v1/daily.json)，可自己选择型号。每天 20:30 尝试生成归档，内容未变或发布失败时保留上次版本。实际日期见[历史索引](https://folkbench.com/data/v1/history.json)。MCP 不读取群消息，也不会主动推送。

**怎么计费和限频？**

官网检测和 MCP 查询分别计数。MCP 首期免费。每个已验证账号可持有 3 把有效密钥，共用每分钟 30 次、每天 500 次和同时 3 次的额度，北京时间零点重置每日额度。握手和工具发现不计入。工具查询受理后按次计数，包含执行失败的调用。控制台保留 30 天调用记录，不保存查询参数和返回内容。

## 社区与许可

[Telegram 交流群](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 群 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench 博客](https://folkbench.com/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-blog)

提交 Issue 时请附客户端版本、型号、归档日期和复现步骤，删去凭据及个人信息。

程序和 Skills 采用 [Apache-2.0](LICENSE)。公开快照数据按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 引用。Folkbench 名称、标志、品牌图及第三方素材另行保留权利。

<p align="center"><b><a href="https://folkbench.com/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=zh-cn-footer">folkbench.com ↗</a></b></p>
