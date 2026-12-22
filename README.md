<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · 日报、对比与 Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[中转站选型指南](docs/ai-api-relays.md) · [赞助站点](#sponsors) · [Folkbench MCP](#mcp) · [配置 MCP](#quickstart)**

**简体中文** · [English](README.en.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Русский](README.ru.md)

</div>

# Folkbench · AI 中转站评测与 API 价格对比

[Folkbench](https://folkbench.com/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-home) 评测提供 Claude、GPT 和 Gemini 的 AI API 中转站。同一个型号，换一家站或换一个计费分组，速度、稳定性和费用都可能不同。你可以在官网查榜、比较报价、检测自己的接口，也能通过 [Folkbench MCP](#mcp) 在编程助手里直接提问。

[中转站排行榜](https://folkbench.com/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-rankings) · [按需求选站](https://folkbench.com/recommend?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-recommend) · [两站对比](https://folkbench.com/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-compare) · [降智监控](https://folkbench.com/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-arena) · [快速检测](https://folkbench.com/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-quick-test) · [研究](https://folkbench.com/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-research)

<details>
<summary>中转站选型指南、评测方法与更多入口</summary>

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

</details>

<a id="sponsors"></a>

## 赞助站点

以下站点支持 Folkbench 的运营。介绍和优惠由赞助方提供，具体条件以各站为准。部分链接可能产生佣金。赞助位与实测榜单分开展示。

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme"><b>Modelflare</b></a> 是由美国注册公司 Havenbyte LLC 运营的可靠 AI 网关。通过一个平台即可接入 80 多款模型，涵盖 GPT、Claude、Gemini、Grok 以及图片和视频生成模型。欢迎全球商业伙伴和企业客户洽谈合作。</p>
<p><b>缓存命中率保障</b>　部分 OpenAI 价格优先、稳定和高级分组分别提供 65%、75% 和 85% 的每日缓存命中率保障。若符合条件的请求未达到目标，Modelflare 会补偿差额。结算后，可在用量面板查看补偿金额。</p>
<p><b>特惠分组</b>　单笔充值 US$20 即可解锁 0.015 倍费率的 GPT 特惠分组。单笔充值 US$50 即可解锁 0.1 倍费率的 Claude 特惠分组。通过 <a href="https://folkbench.com/go/modelflare?source=readme">专属链接注册</a> 可获 US$0.25 额度。</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="智流 FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme"><b>智流 FluxLane</b></a><br>面向开发者和团队的 AI API 网关，支持 GPT、Claude、Gemini、DeepSeek 和 GLM，提供策略路由、多线路容灾和模型能力检测报告。企业和高校可咨询合同、对公转账及开票。部分线路低至 0.1 倍，新用户可领 US$2 体验额度。</td>
</tr>
</table>

[站长入驻](https://folkbench.com/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-sponsors) · 高级套餐包含 README 赞助位，也可单独购买。站长在站长中心保存中英文资料并申请上线，由运营审核后手动登记。

<a id="mcp"></a>

## Folkbench MCP

在 **Claude Code、Codex、Cursor 或 VS Code** 的聊天框里，你可以让助手读日报、对比中转站、按你的用量估算费用，或查找研究原文。只要说清模型和需求，助手就能通过 Folkbench MCP 查到公开实测数据，并附上来源。

<a id="comparison"></a>

> 用 Folkbench 比较 Modelflare 和智流 FluxLane 的 GPT-6.3 Astra。我要跑 100 次代码审查，每次输入 10 万、输出 2 万 tokens。哪组更稳？总费用差多少？

**回答示例**　按[2026 年 12 月 21 日的实测](https://folkbench.com/data/v1/daily/2026-12-21.json)，**Modelflare 的稳定性高出 14.10 个百分点**，智流 FluxLane 的可用率更高。按当日报价跑完 100 次，两组总价只差约 **¥0.06**。

| 中转站与分组 | 样本 | 可用率 | 稳定性 | 100 次估价 |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-example-modelflare) · `openai-first-topup` | 157 | 98.09% | 95.45% | ¥15.94 |
| [智流 FluxLane](https://folkbench.com/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81.35% | ¥16.00 |

<details>
<summary>查看计算过程、原榜名次和探针记录</summary>

两组 [GPT-6.3 Astra](https://folkbench.com/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-example-model) 的统计窗口相同，均为北京时间 12 月 20 日 21:00 至 21 日 21:00。下表单价为人民币／百万 tokens。

| 原榜名次 | 中转站 | 输入价 | 输出价 | 探针一致数 / 可比次数 |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0.7968 | 3.984 | 689/690 |
| 6 | 智流 FluxLane | 0.80 | 4.00 | 暂无数据 |

100 次共输入 1,000 万、输出 200 万 tokens。按未舍入的单价计算，估价不含缓存折扣、重试和附加费用。

- Modelflare · `10 × 0.7968 + 2 × 3.984 = ¥15.936`
- 智流 FluxLane · `10 × 0.80 + 2 × 4.00 = ¥16.00`

Modelflare 的探针于北京时间 12 月 21 日 08:15 测量。该期归档没有智流 FluxLane 同组的可比直连探针记录。

归档版本 `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`

用以下参数调用 `compare_relays`。超过 30 天后可通过上方归档链接复核，查询近期数据可用 `list_snapshots` 选择日期。

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

**怎么判断数据是否适合比较？**

实测表只列已发布、非仅收录、具有平台实测可用率且至少 3 个样本的线路。归档原序可能包含合作档位和运营加权。比较时核对模型、分组、窗口、币种和单位，缺测留空。价格查询可以单独列出尚无实测的报价。引用请注明 Folkbench、日期、版本和来源链接。

</details>

<a id="quickstart"></a>

### 快速开始

**[下载源码](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [创建密钥](https://folkbench.com/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-keys#keys)**

[Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. [注册 Folkbench](https://folkbench.com/register?lang=zh-CN&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-register) 并验证邮箱。在个人控制台打开[密钥管理](https://folkbench.com/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-keys#keys)，为当前设备创建密钥。完整密钥只显示一次。
2. 准备 Node.js 22.18+ 或 24 LTS。下载本仓库并解压，无需安装第三方依赖。将密钥存入本机环境变量 `FOLKBENCH_MCP_KEY`，确保客户端启动时能读取它。
3. 选择对应的[客户端配置模板](docs/clients.md)，把示例路径换成本机的绝对路径，合并到已有配置中。
4. 重启客户端，在新对话里问「用 Folkbench 查最新一期日报，列出有实测的 Claude 型号、各有几家站点，以及归档日期和来源。」

<details>
<summary>Codex 配置示例</summary>

以 [Codex](https://developers.openai.com/codex/mcp/) 为例，将以下内容合入 `~/.codex/config.toml`。

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

</details>

Folkbench MCP 是在本机运行的开源 Model Context Protocol 服务器，通过 stdio 接入客户端。它只查询已发布的数据，不代发模型请求、不切换线路，也不会发起新检测。使用时仅需 Folkbench MCP 密钥，模型服务商的 API Key 请留在你自己的客户端。

### 还可以直接问什么？

| 想解决的问题 | 复制给 AI 助手 |
| :--- | :--- |
| 查日报 | 用 Folkbench 列出最近一期日报里有实测的 Claude 型号。等我选定型号，再按同一归档日期列出各站分组、样本数、可用率和稳定性，附原榜链接。 |
| 估算成本 | 用 Folkbench 比较 GPT-6.3 Astra 各组的输入价和输出价。按输入 10 万、输出 2 万 tokens 估算费用，分币种列出，缺价的不估算。 |
| 比较响应速度 | 用 Folkbench 找出有实测的 Gemini 型号。让我选一个，再查当前榜单，对比各组的首字延迟和样本数，注明测量时段，缺测的留空。 |
| 核对探针 | 先问我站名、型号和分组，再用 Folkbench 查这组的直连探针，列出一致次数、可比次数、测量时间和来源。没有对应记录就说明缺测。 |
| 查研究 | 用 Folkbench 找关于推理强度的研究。列出文章日期、摘要和原文链接。 |

<a id="tools"></a>

<details>
<summary>查看 8 个只读工具及参数用途</summary>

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

</details>

<a id="skills"></a>

### 3 个可选 Agent Skills

将所需的完整目录放入客户端的技能目录，保留其中的 `SKILL.md`。

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md)　「比较最近两期日报，哪些分组的可用率变化值得注意？」
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md)　「每天输入 100 万、输出 20 万 tokens，这两组的费用差多少？」
- [**folkbench-research**](skills/folkbench-research/SKILL.md)　「找出 Folkbench 关于推理强度的研究，按发布日期列出原文。」

<details>
<summary>常见问题和使用限制</summary>

**怎么对比同一日期的两家站？**

用 `list_snapshots` 选一个已发布的日期，从当天日报取准确的型号 ID。把相同的日期和型号传给 `compare_relays` 与 `get_prices`。前者需要两到五家站的短标识，后者还可能返回只有报价的分组。

**可以指定日期查看探针结果吗？**

`get_integrity` 只查当前公开记录，不接受日期。查历史时，用 `get_model_rankings` 指定已发布的日期，核对当日分组附带的探针和测量时间。缺失的数据留空。

**MCP 日报和 Telegram 群里发的一样吗？**

群日报在北京时间 10:00 和 18:00 轮换选取型号。MCP 按需读取[每日归档](https://folkbench.com/data/v1/daily.json)，可自己选择型号。每天 20:30 尝试生成归档，内容未变或发布失败时保留上次版本。实际日期见[历史索引](https://folkbench.com/data/v1/history.json)。MCP 不读取群消息，也不会主动推送。

**怎么计费和限频？**

官网检测和 MCP 查询分别计数。MCP 首期免费。每个已验证账号可持有 3 把有效密钥，共用每分钟 30 次、每天 500 次和同时 3 次的额度，北京时间零点重置每日额度。握手和工具发现不计入。工具查询受理后按次计数，包含执行失败的调用。控制台保留 30 天调用记录，不保存查询参数和返回内容。

</details>

### 社区与许可

[Telegram 交流群](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 群 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench 博客](https://folkbench.com/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-blog)

提交 Issue 时请附客户端版本、型号、归档日期和复现步骤，删去凭据及个人信息。

程序和 Skills 采用 [Apache-2.0](LICENSE)。公开快照数据按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 引用。Folkbench 名称、标志、品牌图及第三方素材另行保留权利。

<p align="center"><b><a href="https://folkbench.com/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=zh-cn-footer">folkbench.com ↗</a></b></p>
