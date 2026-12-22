# AI 中转站怎么选？Claude、GPT 和 Gemini 的实测与比价

[中转站排行榜](https://folkbench.com/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-rankings) · [按需求选站](https://folkbench.com/recommend?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-recommend) · [两站对比](https://folkbench.com/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-compare)

选 API 中转站，先把你准备调用的**具体型号和计费分组**写下来。同一家站最便宜的分组和响应最快的分组可能不同。拿一个分组的报价配上另一个分组的速度，就会高估这条线路的性价比。

| 你要做的事 | 先看哪项 | 再核对什么 |
| --- | --- | --- |
| 用 Claude Code 跑长任务 | [稳定性](https://folkbench.com/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-stability) | [同型号的样本数和分组](#claude) |
| 用 Codex 反复读代码、改文件 | [会话成本](https://folkbench.com/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-cost) | [输入、输出和缓存费用](#gpt) |
| 用 Gemini 做交互式问答 | [首字延迟](https://folkbench.com/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-latency) | [同一时段有几家实测](#gemini) |
| 怀疑模型表现变差 | [降智监控](https://folkbench.com/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-integrity) | [可比次数、协议和测量时间](#checks) |

下面用 [Folkbench 2026 年 12 月 21 日公开归档](https://folkbench.com/data/v1/daily/2026-12-21.json)演示。名次沿用当日原榜，分组名称由站点提供。表内价格均为当时记录的人民币报价，使用前请核对当前费率和适用条件。

<a id="claude"></a>

## 选 Claude Code 中转站，先看哪些数据？

以 [Claude Opus 5.5](https://folkbench.com/models/claude-opus-5-5?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-claude) 为例。归档里有 10 家站符合实测条件，原榜前三的可用率、稳定性和报价给出了三种不同的选择。

| 原榜与分组 | 样本 | 可用率 | 稳定性 | 每百万 tokens 输入 / 输出价 | 任务估价¹ |
| --- | ---: | ---: | ---: | ---: | ---: |
| #1 Modelflare · `claude-first-topup` | 197 | 97.46% | 95.25% | ¥2.656 / ¥13.28 | ¥0.5312 |
| #2 OAIRoute · `Claude Official Relay` | 47 | 97.87% | 88.88% | ¥1.20 / ¥6.00 | ¥0.24 |
| #3 Apiporter · `Claude_core` | 48 | 100% | 91.52% | ¥8.00 / ¥40.00 | ¥1.60 |

¹ 假设输入 10 万、输出 2 万 tokens。按每百万 tokens 的单价计算，任务估价为 `0.1 × 输入单价 + 0.02 × 输出单价`。未计缓存、重试或其他费用。

这三组中，OAIRoute 的估价最低，Apiporter 的可用率最高，Modelflare 的稳定性最高。前两组的统计窗口截至北京时间 12 月 21 日 21:00，第三组截至 20:30，窗口均为 24 小时。48 个样本全部成功，无法保证下一次长任务也能完成。

<a id="gpt"></a>

## Codex 中转站比价，为什么要分开算输入和输出？

看 [GPT-6.3 Astra 的两组实测](../README.md#comparison)。按每百万 tokens 计，Modelflare 的输入、输出单价分别为 ¥0.7968 和 ¥3.984，智流 FluxLane 分别为 ¥0.80 和 ¥4.00。两组的输出单价都是各自输入单价的 5 倍。

| 单次工作量 | Modelflare · `openai-first-topup` | 智流 FluxLane · `GPT-PLUS｜优选线路` |
| --- | ---: | ---: |
| 输入 10 万，输出 2 万 | ¥0.15936 | ¥0.16000 |
| 输入 10 万，输出 10 万 | ¥0.47808 | ¥0.48000 |

只把输出从 2 万增加到 10 万，两组估价都变成了原来的 3 倍。用自己的账单复算时，把普通输入、缓存读取、缓存写入和输出分别乘对应单价。缺少缓存报价时，单列未知费用，别按零元计算。

<a id="gemini"></a>

## Gemini API 中转站只有一家实测，能排出谁最快吗？

这份归档中，[Gemini 4 Carbon](https://folkbench.com/models/gemini-4-carbon?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-gemini) 只有一家站符合实测条件。Modelflare 的 `gemini-stable` 分组有 100 个样本，可用率为 99.00%。这能说明该组当时的表现，缺少同型号对照，无法判断哪家更快。其他站即使列了价格，也不能据此推断它们的速度。

<a id="checks"></a>

## 中转站检测能确认降智或换模吗？

先核对型号、站点、分组和直连协议，再看探针的测量时间和可比作答数。这期归档中，Modelflare 的 `openai-first-topup` 有 690 次可比作答，其中 689 次与参考答案一致。智流 FluxLane 的 `GPT-PLUS｜优选线路` 缺少同组直连探针记录，因此无法比较两组的一致率。仅凭这个比例也无法判断模型是否被替换。

需要核对自己的接口时，可以在官网打开[快速检测](https://folkbench.com/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-check)。不要把密钥粘贴到 GitHub Issue 或聊天里。

### 数据来源与复核

实测样本取自已发布、非仅收录、有平台实测可用率且样本数至少为 3 的线路。历史归档顺序可能包含合作档位和运营加权。本文保留原榜名次，费用按文中的假设另行计算。

[Folkbench 每日归档索引](https://folkbench.com/data/v1/history.json) · [评测方法](https://folkbench.com/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-cn-guide-methods) · [数据许可 CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

归档版本 `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
