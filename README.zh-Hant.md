<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · 日報、比較與 Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/zh-Hant/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[贊助站點](#sponsors) · [免登入試用](#remote) · [架構與原理](#mcp) · [實戰效果](#comparison) · [60 秒接入](#quickstart) · [10 個工具](#tools) · [Agent Skills](#skills) · [選型指南](docs/ai-api-relays.md)**

[简体中文](README.md) · [English](README.en.md) · **繁體中文** · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**替你的 AI 程式助手裝上即時 API 中轉站評測能力。**

**[免登入試用](#remote)** · `https://folkbench.com/mcp` · [使用個人金鑰的本機用戶端](#quickstart)

<a id="sponsors"></a>

## 贊助站點

以下贊助站點支持了 Folkbench 的日常實測與維運。介紹與優惠由各站提供、具體活動以對方官網為準，部分連結含返佣；贊助展示與實測榜單及 MCP 回傳資料完全獨立。

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_zh-hant"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_zh-hant"><b>Modelflare</b></a> 由美國註冊公司 Havenbyte LLC 營運，單一平台涵蓋 200+ 模型，包含 GPT、Claude、Gemini、Grok 與圖片、影片生成模型，歡迎全球商業夥伴與企業洽談合作。可開立發票。</p>
<p><b>快取命中率保障</b>：部分 OpenAI 價格優先、穩定與進階分組分別承諾 65%、75%、85% 的每日快取命中率。符合條件的請求若未達標，平台會按差額自動補償，結算後可在用量面板查看明細。</p>
<p><b>特惠分組</b>：單筆儲值 US$20 解鎖 0.015 倍費率 GPT 特惠分組，單筆儲值 US$50 解鎖 0.1 倍費率 Claude 特惠分組。透過<a href="https://folkbench.com/go/modelflare?source=readme_zh-hant">專屬連結註冊</a>另贈 US$0.25 體驗額度。</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_zh-hant"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="智流 FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_zh-hant"><b>智流 FluxLane</b></a><br>面向開發者與團隊的 AI API 閘道，支援 GPT、Claude、Gemini、DeepSeek 與 GLM，提供策略路由、多線路備援及模型能力檢測報告，支援企業與高校簽合約、對公轉帳與開立發票。部分線路低至 0.1 倍，新使用者可領 CN¥2 體驗額度。</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_zh-hant"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_zh-hant"><b>CheapAI</b></a> 主打價格實惠、容易上手的大型語言模型 API 中轉服務。最低儲值金額為人民幣 20 元，支援多種常見的付款方式，適合經常寫程式、批次執行指令碼或預算有限的開發者。</p>
<p><b>動態費率機制</b>會依帳號池的即時可用容量自動調整價格，GPT 的計費倍率最低可降至 0.06 倍，在降低呼叫成本的同時盡量維持服務可用率。</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_zh-hant"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_zh-hant"><b>Modelpure</b></a> 面向全球開發者及企業，提供200+模型選擇，支援GPT、Claude、Gemini、DeepSeek等48款語言模型，gpt-image、nano-banana、wan、seedream等71款圖片模型，seedance、kling、wan、MiniMax等86款影片模型，模型涵蓋範圍廣，熱門模型持續上架。</p>
<p><b>Agent 生態系：</b> 站內提供包含一鍵式 Agent 串接 CLI 等多種串接方式，快速支援 WorkBuddy、豆包工作、千問辦公、codex、Claude code 等60+款主流 Agent，支援按 Agent 獨立分析用量與成本。讓使用者在熟悉的工具中串接使用更好的模型。</p>
<p><b>快取保障：</b> GPT 指定群組提供最高 85% 的每日快取命中率保障，未達標部分自動補償。</p>
<p><b>儲值保障：</b> 支援24小時無理由退款，<a href="https://folkbench.com/go/modelpure?source=readme_zh-hant">限時註冊即贈 US$0.25 額度</a>，邀請好友註冊雙方可得實付金額 8% 贈額。</p>
<p><b>模型特惠：</b>單筆儲值滿 US$20 解鎖 0.085 倍率 Claude 群組，滿 US$50 解鎖 0.015 倍率 GPT 群組。分級儲值最高贈送 15%，加密貨幣儲值額外贈送 3%，合計最高贈送 18%</p>
</td>
</tr>
</table>

想合作展示贊助位？前往[站長進駐](https://folkbench.com/zh-Hant/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-sponsors)了解進階方案或單獨贊助方案（審核通過後上線）。

<a id="remote"></a>

## 免登入試用

在用戶端新增遠端 MCP 服務，選擇 **Streamable HTTP** 並貼上下方網址。無須安裝 Node.js，也不必填寫金鑰。

```text
https://folkbench.com/mcp
```

> 用 Folkbench 查 GPT-6.3 Astra 的實測可用率和報價，並附上來源連結。

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · 一次查詢即可取得目前可用率榜的實測群組、樣本數、同組報價和來源。請提供完整版本，無法區分型號時只列候選項目。
- `get_station` · 依站名或簡稱查詢基本資料。
- `get_daily_digest` · 查看最新公開歸檔的涵蓋範圍與代表型號。
- `search_content` · `{"kind":"brief","locale":"zh-Hant"}` · 查看最新快訊。將 `kind` 改為 `blog` 查部落格文章，改為 `research` 查研究。

四個工具共用額度。每個 IPv4 位址或 IPv6 `/64` 網段每 60 分鐘可查詢一次，每次最多三筆。交握和取得工具清單不計次。查詢受理後即計次，超額時請依 `Retry-After` 等待。

[使用個人金鑰的本機用戶端 →](#quickstart)

<a id="mcp"></a>

## 使用個人金鑰的本機用戶端

Folkbench MCP 是一個輕量、零依賴的本機 **Model Context Protocol (MCP) 伺服器**（內建 **10 個唯讀工具**），搭配 **3 個開箱即用的 Agent Skills**，讓 **Claude Code、Codex、Cursor、VS Code** 直接連上 [Folkbench](https://folkbench.com/zh-Hant/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-home) 每日實測資料——在對話裡問一句，Agent 就能自主查榜、比較 2–5 家中轉站、按真實 token 用量算總帳、查防降級直連探針，並附上可溯源的快照版本與來源連結。

需要歷史資料、比較、篩選或探針明細時，請使用本機 stdio 用戶端。驗證電子郵件後可免費建立金鑰，每個帳號每天 500 次。

```mermaid
flowchart LR
    A["AI 程式助手<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp（本機）<br/>stdio · JSON-RPC · 零依賴"]
    C["Folkbench MCP API<br/>folkbench.com/api/mcp"]
    D["10 個唯讀資料工具<br/>日報 · 榜單 · 比較 · 報價 · 探針 · 研究"]

    A -- "本機 stdio（僅工具名與參數）" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "附日期、快照版本與出處的結構化結果" --> A
```

- **零第三方依賴**：純 Node.js（22.18+ / 24 LTS）直跑 `src/server.ts`，免 `npm install`、免建置。
- **嚴格唯讀**：只查詢 Folkbench 已發布的公開資料，**不代發模型推論請求、不改線路設定、不觸發新檢測**。
- **金鑰隔離**：接入僅需一把 Folkbench MCP 金鑰；你自己的模型商 API Key 留在本機用戶端，永遠不會經過本服務。

<a id="comparison"></a>

## 實戰效果：一句自然提問，Agent 自己查數算帳

> 用 Folkbench 比較一下 Modelflare 和智流 FluxLane 的 GPT-6.3 Astra。我準備跑 100 次程式碼審查，每次大概 10 萬輸入、2 萬輸出 tokens，哪家更穩？總價差多少？

Agent 會自動拉取同一統計窗口的資料並完成核算：

**Agent 回覆示例**：按 [2026 年 12 月 21 日的實測歸檔](https://folkbench.com/data/v1/daily/2026-12-21.json)，**Modelflare 的穩定性高出 14.10 個百分點**，智流 FluxLane 的可用率更高；按當天報價跑完 100 次，兩組總花費只差約 **¥0.06**。

| 中轉站與分組 | 樣本數 | 可用率 | 穩定性 | 100 次估價 |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/zh-Hant/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-example-modelflare) · `openai-first-topup` | 157 | 98.09% | 95.45% | ¥15.94 |
| [智流 FluxLane](https://folkbench.com/zh-Hant/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81.35% | ¥16.00 |

<details>
<summary>展開查看 Agent 呼叫的底層參數、計算明細和探針記錄</summary>

兩組 [GPT-6.3 Astra](https://folkbench.com/zh-Hant/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-example-model) 統計窗口一致，均為北京時間 12 月 20 日 21:00 至 21 日 21:00。下表單價單位為人民幣 / 百萬 tokens：

| 原榜名次 | 中轉站 | 輸入價 | 輸出價 | 探針一致 / 可比次數 |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0.7968 | 3.984 | 689 / 690 |
| 6 | 智流 FluxLane | 0.80 | 4.00 | 暫無記錄 |

100 次共 1,000 萬輸入、200 萬輸出 tokens，按原始單價直算（不含快取折扣、重試與其他附加費用）：

- Modelflare：`10 × 0.7968 + 2 × 3.984 = ¥15.936`
- 智流 FluxLane：`10 × 0.80 + 2 × 4.00 = ¥16.00`

其中 Modelflare 的直連探針記錄於北京時間 12 月 21 日 08:15；該期歸檔暫無智流 FluxLane 同分組的直連探針資料。

- 歸檔版本：`public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- 重現呼叫（`compare_relays`，超過 30 天可直接看上方歸檔 JSON，近期日期可用 `list_snapshots` 查詢）：

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

**比較口徑說明**

只有已公開發布、具備平台實測可用率且至少有 3 個樣本的分組，才會進入實測比較表；僅收錄報價、尚無實測的分組會在查價時單獨列出。榜單預設排序可能包含合作展示權重，做決策時建議直接核對同模型、同分組、同統計窗口下的實測指標、幣種與計價單位，缺測項會留空。引用資料請註明 Folkbench、歸檔日期、版本號與來源連結。

</details>

### 還可以直接把這些交給 Agent

| 場景 | 複製給 AI 助手 | Agent 自動呼叫的工具 |
| :--- | :--- | :--- |
| 看每日實測 | 用 Folkbench 看一下最新一期日報裡，有實測資料的 Claude 模型有哪些？我挑一個你再幫我列各家分組的樣本數、可用率和穩定性。 | `get_daily_digest` → `get_model_rankings` |
| 按用量算成本 | 用 Folkbench 查一下 GPT-6.3 Astra 各家分組的輸入輸出單價，按每次 10 萬輸入、2 萬輸出估算總價，分幣種列出來，沒報價的略過。 | `get_prices` |
| 比回應速度 | 用 Folkbench 看看目前哪些 Gemini 模型有實測，幫我比較一下各家分組的首字延遲和樣本數，標清楚測量時間。 | `get_daily_digest` → `get_model_rankings` |
| 查降級探針 | 用 Folkbench 查一下某家中轉站某個分組的直連探針記錄，看看一致次數、樣本數和最近檢測時間，沒測過就直說。 | `get_integrity` |
| 翻研究報告 | 用 Folkbench 搜一下關於推理強度（Reasoning Effort）的研究文章，給我發布日期、核心結論和原文連結。 | `search_content` |

<a id="quickstart"></a>

## 60 秒接入你的程式助手

**[下載原始碼](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [建立免費金鑰](https://folkbench.com/zh-Hant/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-keys#keys)**　｜　各用戶端範本：[Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. 取得原始碼與 MCP 金鑰（不用 `npm install`）

確保本機已安裝 **Node.js 22.18+ 或 24 LTS**，複製本倉庫（或直接下載解壓縮 ZIP）：

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

然後[註冊 Folkbench](https://folkbench.com/register?lang=zh-Hant&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-register) 並驗證電子郵件，在個人控制台的[金鑰管理](https://folkbench.com/zh-Hant/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-keys#keys)裡新建一把金鑰（完整金鑰只在建立時顯示一次，記得馬上存好），設為本機環境變數 `FOLKBENCH_MCP_KEY`。

### 2. 寫進用戶端設定

將下方路徑換成你本機 `folkbench-mcp/src/server.ts` 的絕對路徑（Cursor / VS Code 設定見[用戶端設定範本](docs/clients.md)）：

**Claude Code**（專案根目錄 `.mcp.json`）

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

**Codex**（`~/.codex/config.toml`，參考 [Codex MCP 文件](https://developers.openai.com/codex/mcp/)）

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. 重新啟動並驗證

重新啟動用戶端，開個新對話問一句即可跑通：

> 「用 Folkbench 查最新一期日報，看看現在有哪些有實測資料的 Claude 模型，各有幾家站，順便附上日期和來源。」

<a id="tools"></a>

## 10 個唯讀 MCP 工具一覽

接入後用戶端會自動探索以下 10 個工具，Agent 會依你的問題自行組合呼叫：

| 類別 | 工具 | 能給 Agent 提供什麼能力 |
| :--- | :--- | :--- |
| **日報與歸檔** | `get_daily_digest` | 讀取最新或指定日期的日報：模型覆蓋、新收錄站點與新文章；傳 `model_id` 時最多回傳 5 家實測站點。 |
| | `list_snapshots` | 列出最近 30 個北京時間自然日內已發布的歸檔日期與版本號。 |
| **模型與選站** | `search_models` | 依名稱或別名找出確切的模型 ID，分別列出不同版本。 |
| | `find_relays` | 依可用率、首字延遲、安全等級或預算篩選實測群組，可按輸入與輸出 token 數估算費用。 |
| **榜單與比較** | `get_model_rankings` | 查某個模型的實測分組清單，含樣本數、可用率、穩定性、延遲與參考工作階段成本。 |
| | `compare_relays` | 橫向比較同一模型下 2–5 家站的分組表現，並保留原榜名次。 |
| **站點與報價** | `get_station` | 按站名或短標識查站點詳情，包括模型分組、資料安全等級與退款說明。 |
| | `get_prices` | 對照官方參考價與各站分組報價，區分輸入/輸出、幣種、計價單位和記錄日期。 |
| **探針與研究** | `get_integrity` | 查指定站點、模型、分組及協定的直連探針記錄（一致次數、可比次數與檢測時間）。 |
| | `search_content` | 用 `kind` 選擇部落格、研究或快訊，每頁最多 3 筆，附標題、摘要、日期和原文連結。可指定 `locale` 和 `query`。省略 `kind` 時會同時搜尋部落格和研究。 |

<a id="skills"></a>

## 3 個開箱即用的 Agent Skills

除了底層 MCP 工具，本倉庫還附帶 3 個依 Agent Skills 規範撰寫的工作流技能——裝進用戶端後，Agent 會按固定口徑做日報波動排查、按量比價與研究引用，不容易漏核日期或混用幣種。

**一鍵安裝（推薦）**：

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

也可手動將對應的完整資料夾（保留其中的 `SKILL.md`）複製到用戶端 Skills 目錄：[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Skill | 適用場景 | 一句話觸發示例 |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | 比較最近兩期日報，快速挑出可用率波動明顯的分組 | 「比較最近兩期日報，哪些分組的可用率變化值得注意？」 |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | 按你的日均 token 用量算清兩組總費用差與穩定性權衡 | 「每天輸入 100 萬、輸出 20 萬 tokens，這兩組的費用差多少？」 |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | 查詢並引用部落格文章、研究或快訊 | 「用繁體中文整理 Folkbench 最新三則快訊，附上日期和原文連結。」 |

## Folkbench 官網直達與 FAQ

除了在程式助手裡用 MCP，也可以直接在網頁端看榜、比報價或檢測自己正在用的線路：

[中轉站排行榜](https://folkbench.com/zh-Hant/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-rankings) · [按需求選站](https://folkbench.com/zh-Hant/recommend?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-recommend) · [兩站比較](https://folkbench.com/zh-Hant/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-compare) · [降級監控](https://folkbench.com/zh-Hant/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-arena) · [快速檢測](https://folkbench.com/zh-Hant/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-quick-test) · [研究](https://folkbench.com/zh-Hant/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-research)

<details>
<summary>按場景直達官網頁面：目錄、穩定性榜、延遲榜、成本榜與選型指南</summary>

| 你想了解什麼 | 直達入口 |
| :--- | :--- |
| 哪些站提供我要的模型？ | [中轉站目錄](https://folkbench.com/zh-Hant/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-stations) · [兩站比較](https://folkbench.com/zh-Hant/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-compare) |
| Claude Code 配哪家中轉站合適？ | [按模型和偏好選站](https://folkbench.com/zh-Hant/recommend?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-recommend) · [Claude 分組實測](docs/ai-api-relays.md#claude) |
| 跑長任務穩不穩？首字回應有多快？ | [穩定性榜](https://folkbench.com/zh-Hant/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-stability) · [回應速度榜](https://folkbench.com/zh-Hant/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-latency) |
| Codex 中轉哪家更划算？ | [工作階段成本榜](https://folkbench.com/zh-Hant/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-cost) · [GPT 比價算例](#comparison) |
| Gemini 線路目前有哪些實測資料？ | [查看 Gemini 實測樣本](docs/ai-api-relays.md#gemini) |
| 怎麼判斷有沒有被暗中降級？ | [降級監控](https://folkbench.com/zh-Hant/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-arena) · [評測方法](https://folkbench.com/zh-Hant/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-methods) |
| 想看深度實驗與資料複盤？ | [部落格](https://folkbench.com/zh-Hant/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-blog) · [研究論文](https://folkbench.com/zh-Hant/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-research) · [研究站](https://research.folkbench.com/) |

想順手測一下自己正在用的介面，可以直接打開官網的[快速檢測](https://folkbench.com/zh-Hant/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-quick-test)：免登入每天可測 2 次，[註冊並登入](https://folkbench.com/register?lang=zh-Hant&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-register)後每天 5 次，還能直接拉取你介面底下的可用模型清單。

</details>

<details>
<summary>常見問題與免費額度說明</summary>

**怎麼確保比較的兩家站用的是同一天的資料？**
先用 `list_snapshots` 選一個已發布的歸檔日期，從當天日報取得準確的 `model_id`，再把同一個日期和模型 ID 傳給 `compare_relays`（支援 2–5 家站的短標識）與 `get_prices`。查價介面也會一併列出尚無實測資料的純報價分組。

**能不能查歷史某一天的探針記錄？**
`get_integrity` 只回傳目前公開的最新探針記錄，不支援傳日期。如果想回看歷史某天，可以用 `get_model_rankings` 指定已發布的日期，查看當天各分組附帶的探針結果和測量時間；缺失記錄會留空。

**MCP 讀到的日報和 Telegram 群裡發的一樣嗎？**
群裡是在北京時間 10:00 和 18:00 輪換推送某個模型；MCP 則是按需讀取[每日歸檔](https://folkbench.com/data/v1/daily.json)，你可以自己挑任意模型來查。歸檔每天 20:30 嘗試更新，若內容無變化或發布失敗會沿用上一版（實際日期見[歷史索引](https://folkbench.com/data/v1/history.json)）。MCP 不會讀取群訊息，也不會主動推送。

**收費嗎？呼叫額度怎麼算？**
MCP 首期免費，與官網快速檢測額度分開計算：
- 每個已驗證信箱的帳號最多持有 **3 把**有效金鑰，共用 **30 次/分鐘、500 次/天、3 路並發**額度，北京時間零點重置。
- 交握與工具探索不扣額度；工具查詢一旦受理即計一次（含執行失敗的呼叫）。
- 控制台保留最近 30 天的呼叫記錄，但不儲存你的查詢參數與回傳內容。

</details>

### 社群與開源許可

[Telegram 交流群](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 群 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench 部落格](https://folkbench.com/zh-Hant/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=zh-hant-blog)

遇到問題歡迎提 Issue，順手附上用戶端版本、查詢的模型與歸檔日期以及重現步驟（記得把金鑰和個人資訊刪乾淨）。

本倉庫程式碼與 Skills 採用 [Apache-2.0](LICENSE) 授權開源；公開快照資料依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 引用；Folkbench 名稱、標誌、品牌視覺及第三方素材另行保留權利。

<p align="center"><b><a href="https://folkbench.com/zh-Hant/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=zh-hant-footer">folkbench.com ↗</a></b></p>
