<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · 日報、API 中継サービスの比較、エージェントスキル">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/ja/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[スポンサー](#sponsors) · [ログインせずに試す](#remote) · [仕組み](#mcp) · [実例](#comparison) · [60 秒で接続](#quickstart) · [10 つのツール](#tools) · [Agent Skills](#skills)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · **日本語** · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**コーディングエージェントに、リアルタイムの AI API 中継実測データを直結。**

**[ログインせずに試す](#remote)** · `https://folkbench.com/mcp` · [個人キーを使うローカルクライアント](#quickstart)

<a id="sponsors"></a>

## スポンサー

以下のスポンサーが Folkbench の日々の測定と運営を支援しています。紹介文と特典は各社から提供されたもので、最新条件は各サイトをご確認ください（一部リンクには紹介手数料が含まれます）。スポンサー掲載と実測ランキングおよび MCP の返却データは完全に独立しています。

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_ja"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_ja"><b>Modelflare</b></a> は米国登記の Havenbyte LLC が運営する AI ゲートウェイです。GPT・Claude・Gemini・Grok や画像・動画生成を含む 200 種類以上のモデルに単一プラットフォームからアクセスでき、世界中の法人・パートナー連携に対応しています。請求書の発行も可能です。</p>
<p><b>キャッシュヒット率保証</b>：対象の OpenAI Price Priority / Stable / Premium グループでは、1 日あたりそれぞれ 65%・75%・85% のキャッシュヒット率を保証。基準を下回った場合は差額が自動でクレジット補填され、精算後に利用ダッシュボードで確認できます。</p>
<p><b>特別料金</b>：1 回 US$20 のチャージで 0.015 倍の GPT 特別グループ、US$50 のチャージで 0.1 倍の Claude 特別グループが利用可能。<a href="https://folkbench.com/go/modelflare?source=readme_ja">専用リンク</a>からの登録で US$0.25 のクレジットが付与されます。</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_ja"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_ja"><b>FluxLane</b></a><br>開発チーム向けの API ゲートウェイ。GPT・Claude・Gemini・DeepSeek・GLM に対応し、ポリシールーティング、フェイルオーバー、モデル評価レポートを提供します。中国の企業・大学向けの契約・請求書・振込にも対応。倍率は最低 0.1 倍、新規登録で CN¥2 分の試用クレジット付き。</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_ja"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_ja"><b>CheapAI</b></a> は、大規模言語モデルの API を低価格で手軽に使える中継サービスです。20 人民元からチャージでき、複数の一般的な決済方法に対応しています。日常的にコードを書く方や、スクリプトを一括実行する方、予算を抑えたい開発者に適しています。</p>
<p><b>変動料金制</b>を採用し、アカウントプールの空き状況に応じて料金をリアルタイムで自動調整します。GPT の料金倍率は最低 0.06 倍まで下がることがあり、サービスの可用性をできる限り維持しながら API の利用コストを抑えることを目指しています。</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_ja"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_ja"><b>Modelpure</b></a> は世界中の開発者や企業向けに 200 以上のモデルを提供しています。GPT、Claude、Gemini、DeepSeek などの言語モデル 48 種、gpt-image、nano-banana、wan、seedream などの画像モデル 71 種、seedance、kling、wan、MiniMax などの動画モデル 86 種を幅広く取り揃え、話題の新モデルも随時追加しています。</p>
<p><b>エージェントのエコシステム</b>　ワンクリックでエージェントを接続できる CLI など、複数の接続方法を用意しています。WorkBuddy、Doubao Work、Qwen Work、Codex、Claude Code など 60 以上の主要エージェントとすぐに連携でき、使用量とコストを個別に分析できます。使い慣れたツールでより優れたモデルを利用できます。</p>
<p><b>キャッシュ保証</b>　対象の GPT グループでは、1 日あたり最大 85% のキャッシュヒット率を保証し、未達分を自動で補填します。</p>
<p><b>チャージ保証</b>　24 時間以内なら理由を問わず返金に対応します。期間限定で<a href="https://folkbench.com/go/modelpure?source=readme_ja">新規登録時に US$0.25 分のクレジットを進呈</a>。招待した友人が登録すると、双方が実際の支払額の 8% に相当するボーナスクレジットを受け取れます。</p>
<p><b>モデル特典</b>　1 回のチャージ額が US$20 以上で料金倍率 0.085 倍の Claude グループ、US$50 以上で 0.015 倍の GPT グループが利用できます。金額に応じたボーナスは最大 15% で、暗号資産によるチャージならさらに 3% が加わり、合計で最大 18% になります。</p>
</td>
</tr>
</table>

スポンサー掲載をご希望の方は、[サービス登録](https://folkbench.com/ja/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-sponsors)から上位プランまたは単独スポンサー枠をご確認ください（審査後に掲載されます）。

<a id="remote"></a>

## ログインせずに試す

クライアントにリモート MCP サーバーを追加し、**Streamable HTTP** を選んで下記の URL を貼り付けます。Node.js のインストールやキーの入力は不要です。

```text
https://folkbench.com/mcp
```

> Folkbench で GPT-6.3 Astra の稼働率の実測値と料金を調べて、出典のリンクを付けてください。

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · 現在の稼働率ランキングにある実測グループ、サンプル数、同じグループの料金、出典を一度に取得します。バージョンまで指定してください。特定できない場合は候補のみを返します。
- `get_station` · 名前またはスラッグから事業者の概要を調べます。
- `get_daily_digest` · 最新の公開アーカイブの対象範囲と主要モデルを確認します。
- `search_content` · `{"kind":"brief","locale":"ja"}` · 最新の速報を取得します。ブログ記事は `kind` を `blog` に、研究論文は `research` に変更します。

4 つのツールで共通の上限は、IPv4 アドレスまたは IPv6 の `/64` ごとに 60 分に 1 回、結果は最大 3 件です。接続とツール一覧の取得は回数に含まれません。受理された照会は失敗しても 1 回と数えます。上限に達した場合は `Retry-After` の時間だけお待ちください。

[個人キーを使うローカルクライアント →](#quickstart)

<a id="mcp"></a>

## 個人キーを使うローカルクライアント

Folkbench MCP は軽量・外部依存ゼロのローカル **Model Context Protocol (MCP) サーバー**（**10 つの読み取り専用ツール**内蔵）と **3 つの Agent Skills** で、**Claude Code・Codex・Cursor・VS Code** を [Folkbench](https://folkbench.com/ja/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-home) の日次実測データに直接つなぎます。チャットでひとこと聞くだけで、エージェントが 2〜5 社の比較・実トークン量での試算・直接プローブ確認を行い、スナップショット版と出典リンク付きで答えます。

履歴、比較、絞り込み、プローブの詳細にはローカルの stdio クライアントを使います。メール認証後に無料でキーを作成でき、1 アカウントにつき 1 日 500 回まで利用できます。

```mermaid
flowchart LR
    A["AI コーディングエージェント<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp（ローカル）<br/>stdio · JSON-RPC · 依存ゼロ"]
    C["Folkbench MCP API<br/>folkbench.com/api/mcp"]
    D["10 つの読み取り専用ツール<br/>日報 · ランキング · 比較 · 単価 · プローブ · 論文"]

    A -- "ローカル stdio（ツール名と引数のみ）" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "日付・スナップショット版・出典付きデータ" --> A
```

- **外部依存ゼロ**：Node.js 22.18+ / 24 LTS で `src/server.ts` をそのまま起動（`npm install`・ビルド不要）。
- **厳格な読み取り専用**：公開済みデータのみを参照し、**推論の中継・経路切替・新規テスト実行は一切行いません**。
- **キー分離**：必要なのは Folkbench MCP キーのみ。モデル提供元の API キーはローカルクライアントに残したまま使えます。

<a id="comparison"></a>

## 実例：ひとこと聞くだけで比較・試算まで完了

> Folkbench で Modelflare と FluxLane の GPT-6.3 Astra を比較して。コードレビューを 100 回（1 回あたり入力 10 万・出力 2 万トークン）回す場合、どっちが安定していて総額はいくら違う？

エージェントが同一測定期間のデータを取得し、自動で比較・試算します：

**回答例**：[2026 年 12 月 21 日の実測アーカイブ](https://folkbench.com/data/v1/daily/2026-12-21.json)では、**安定性は Modelflare が 14.10 ポイント高く**、可用率は FluxLane が上回りました。当日の単価で 100 回実行すると、総額差は Modelflare が約 **0.06 元**安い計算です。

| サービスとグループ | 測定件数 | 可用率 | 安定性 | 100 回分の推定額 |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/ja/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-example-modelflare) · `openai-first-topup` | 157 | 98.09% | 95.45% | 15.94 元 |
| [FluxLane](https://folkbench.com/ja/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81.35% | 16.00 元 |

<details>
<summary>計算の内訳、原ランキング順位、プローブ結果を見る</summary>

[GPT-6.3 Astra](https://folkbench.com/ja/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-example-model) の両グループとも、測定期間は 12 月 20 日 13:00〜21 日 13:00（UTC）で共通です。単価は 100 万トークンあたりの人民元です。

| 順位 | サービス | 入力 | 出力 | プローブ一致 / 比較可能数 |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0.7968 | 3.984 | 689 / 690 |
| 6 | FluxLane | 0.80 | 4.00 | データなし |

100 回分で入力 1,000 万・出力 200 万トークン。丸め前の単価でそのまま算出しています（キャッシュ割引・リトライ・追加手数料は含みません）。

- Modelflare：`10 × 0.7968 + 2 × 3.984 = 15.936 元`
- FluxLane：`10 × 0.80 + 2 × 4.00 = 16.00 元`

Modelflare の直接プローブは 12 月 21 日 00:15（UTC）に実施されました。このアーカイブには FluxLane の該当グループに対する比較可能な直接プローブ記録がありません。

- アーカイブ版：`public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- `compare_relays` の再現引数（30 日以降は上のアーカイブ JSON から確認可能。直近の日付は `list_snapshots` で取得）：

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

## 60 秒で接続（クイックスタート）

**[ZIP をダウンロード](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [無料キーを作成](https://folkbench.com/ja/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-keys#keys)**　｜　各クライアント設定：[Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. リポジトリ取得と MCP キー発行（`npm install` 不要）

**Node.js 22.18+ または 24 LTS** を用意し、リポジトリを取得（または ZIP を展開）します：

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

[Folkbench に登録](https://folkbench.com/register?lang=ja&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-register)してメール認証後、「マイページ → アクセスキー」でキーを発行（表示は一度限り）し、環境変数 `FOLKBENCH_MCP_KEY` に設定します。

### 2. クライアント設定へ追加

パスをローカルの `folkbench-mcp/src/server.ts` の絶対パスに置き換えます（Cursor / VS Code は `docs/clients.md` を参照）：

**Claude Code**（`.mcp.json`）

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

**Codex**（`~/.codex/config.toml`）

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. 再起動して試す

クライアントを再起動し、新しいチャットで次のように聞いてみてください：

> 「Folkbench の最新の日報を見て、実測データがある Claude モデルとそれぞれの測定事業者数を教えて。日付と出典も付けて。」

<a id="tools"></a>

## 10 つの読み取り専用 MCP ツール

接続すると、クライアントが以下の 10 ツールを自動認識し、質問に応じて組み合わせて呼び出します：

| カテゴリ | ツール | エージェントに提供する機能 |
| :--- | :--- | :--- |
| **日報・スナップショット** | `get_daily_digest` | 最新または指定日の日報（モデル網羅・新規掲載・最新記事）。`model_id` 指定時は最大 5 社の実測値を取得。 |
| | `list_snapshots` | 直近 30 日間（北京時間）に公開されたアーカイブ日付とバージョンを一覧表示。 |
| **モデルと事業者の検索** | `search_models` | 名前や別名からバージョン別に正確なモデル ID を取得します。 |
| | `find_relays` | 稼働率、最初のトークンまでの時間、安全性、予算で実測グループを絞り込みます。入出力トークン数を指定すると費用を試算できます。 |
| **ランキング・比較** | `get_model_rankings` | モデルごとの実測グループ、件数、可用率、安定性、遅延、推定セッション費用を取得。 |
| | `compare_relays` | 同一モデルについて 2〜5 社を横並び比較（元の順位を保持）。 |
| **事業者・料金** | `get_station` | 事業者名やスラッグから対応モデル、グループ、データ安全性、返金条件を確認。 |
| | `get_prices` | 公式参考価格と各グループの単価を単位・通貨・記録日付きで照合。 |
| **プローブ・論文** | `get_integrity` | 同一事業者・モデル・グループ・直結方式の直接プローブ一致数と測定時刻を確認。 |
| | `search_content` | `kind` を指定すると、タイトル・要約・日付・原文リンクを 1 ページに最大 3 件表示します。`locale` で言語、`query` でキーワードを指定できます。`kind` を省略するとブログと研究論文をまとめて検索します。 |

<a id="skills"></a>

## 3 つの Agent Skills

MCP ツールに加え、日付合わせや通貨分離、出典明記の手順を組み込んだ 3 つの Agent Skills を同梱しています。

**ワンコマンド導入：**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

手動で配置する場合は、各フォルダごとスキルディレクトリへコピーしてください：[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Skill | 得意なタスク | 呼び出し例 |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | 直近 2 回の日報を比較し可用率の変動を抽出 | 「直近 2 回の日報を比べて、可用率が大きく動いたグループを教えて」 |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | 日次トークン量に応じた 2 グループの総額・安定性比較 | 「毎日入力 100 万・出力 20 万トークンだと、この 2 グループの費用差は？」 |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | ブログ記事・研究論文・速報の検索と引用 | 「Folkbench の最新の速報を 3 件、日本語で要約して。日付と原文リンクも付けて」 |

## Folkbench Web 版・FAQ

ブラウザから直接ランキングを見たり、自分の接続先をテストしたりもできます：

[ランキング](https://folkbench.com/ja/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-rankings) · [事業者の比較](https://folkbench.com/ja/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-compare) · [モデルの挙動](https://folkbench.com/ja/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-arena) · [クイックテスト](https://folkbench.com/ja/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-quick-test) · [研究論文](https://folkbench.com/ja/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-research)

<details>
<summary>Web 版の目的別リンク（一覧・安定性・遅延・費用・評価方法）</summary>

- 使いたいモデルを扱う事業者を探す：[中継サービス一覧](https://folkbench.com/ja/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-stations) · [比較ページ](https://folkbench.com/ja/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-compare)
- 長時間タスクやコストを比べる：[安定性](https://folkbench.com/ja/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-stability) · [応答速度](https://folkbench.com/ja/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-latency) · [セッション費用](https://folkbench.com/ja/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-cost)
- 検証手法や実験レポートを読む：[評価方法](https://folkbench.com/ja/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-methods) · [ブログ](https://folkbench.com/ja/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-blog) · [研究論文](https://folkbench.com/ja/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-research)

自分の接続先を確認するには[クイックテスト](https://folkbench.com/ja/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-quick-test)が使えます（未ログインで 1 日 2 回、[登録・ログイン](https://folkbench.com/register?lang=ja&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-register)で 1 日 5 回。MCP とは別枠です）。

</details>

<details>
<summary>更新タイミング・比較条件・利用上限</summary>

- **更新と Telegram の違い**：Telegram グループは北京時間 10:00・18:00 にモデルを輪番で紹介するのに対し、MCP は[日次アーカイブ](https://folkbench.com/data/v1/daily.json)から好きなモデルをオンデマンドで取得します。アーカイブは毎日 20:30 に更新を試み、変更がない場合や失敗時は前回版を維持します（公開日は[履歴一覧](https://folkbench.com/data/v1/history.json)を参照）。
- **比較・引用ルール**：実測比較の対象は、公開済みの可用率と 3 件以上の測定サンプルがあるルートのみです（価格のみ掲載のグループは料金検索時に分けて表示されます）。掲載順には提携・編集上の調整が含まれる場合があるため、モデル・グループ・測定期間・単位を確認してください。引用時は Folkbench・日付・バージョン・出典リンクを明記してください。
- **料金と利用枠**：初期版は無料で、Web のクイックテストとは別枠です。1 アカウントにつき有効キー **3 本**まで、共有枠は **毎分 30 回・毎日 500 回・同時 3 件**（北京時間 0:00 リセット）。ハンドシェイクとツール一覧取得は対象外、受理されたツール呼び出しは失敗時も含めカウントされます。履歴は引数・応答を除き 30 日間保持されます。

</details>

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · コードとスキルは [Apache-2.0](LICENSE)、公開データは [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（Folkbench の名称・ロゴ・ブランド素材および第三者素材は対象外です）。

<p align="center"><b><a href="https://folkbench.com/ja/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=ja-footer">folkbench.com ↗</a></b></p>
