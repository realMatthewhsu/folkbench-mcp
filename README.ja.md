<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · 日報、API 中継サービスの比較、エージェントスキル">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/ja/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[スポンサー](#sponsors) · [Folkbench MCP](#mcp) · [クイックスタート](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · **日本語** · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench · AI API 中継サービスの実測と料金比較

Claude・GPT・Gemini を扱うサードパーティの API 中継サービスは、まったく同じモデルでも事業者や料金グループが違うだけで、応答速度・長時間タスクの安定性・実コストが大きく変わります。[Folkbench](https://folkbench.com/ja/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-home) は各サービスの可用率、レイテンシ、料金、モデル挙動の一貫性を毎日実測しています。Web でランキングや自分のエンドポイントを確認できるほか、[Folkbench MCP](#mcp) をつなげばコーディングアシスタントのチャットから直接比較・試算できます。

[ランキング](https://folkbench.com/ja/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-rankings) · [事業者の比較](https://folkbench.com/ja/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-compare) · [モデルの挙動](https://folkbench.com/ja/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-arena) · [クイックテスト](https://folkbench.com/ja/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-quick-test) · [研究論文](https://folkbench.com/ja/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-research)

<details>
<summary>目的別の入り口：サービス一覧・各種ランキング・評価方法</summary>

- 使いたいモデルを扱う事業者を探す：[中継サービス一覧](https://folkbench.com/ja/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-stations) · [比較ページ](https://folkbench.com/ja/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-compare)
- 長時間タスクやコストを比べる：[安定性](https://folkbench.com/ja/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-stability) · [応答速度](https://folkbench.com/ja/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-latency) · [セッション費用](https://folkbench.com/ja/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-cost)
- 検証手法や実験レポートを読む：[評価方法](https://folkbench.com/ja/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-methods) · [ブログ](https://folkbench.com/ja/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-blog) · [研究論文](https://folkbench.com/ja/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-research)

いま使っている接続先を手早く確認したい場合は、[クイックテスト](https://folkbench.com/ja/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-quick-test)を使えます。未ログインで 1 日 2 回、[登録・ログイン](https://folkbench.com/register?lang=ja&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-register)すると 1 日 5 回まで測定でき、MCP の利用枠とは別カウントです。

</details>

<a id="sponsors"></a>

## スポンサー

以下のスポンサーが Folkbench の日々の測定と運営を支援しています。紹介文と特典は各社から提供されたもので、最新条件は各サイトをご確認ください（一部リンクには紹介手数料が含まれます）。スポンサー掲載と実測ランキングは完全に独立しています。

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_ja"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_ja"><b>Modelflare</b></a> は米国登記の Havenbyte LLC が運営する AI ゲートウェイです。GPT・Claude・Gemini・Grok や画像・動画生成を含む 80 種類以上のモデルに単一プラットフォームからアクセスでき、世界中の法人・パートナー連携に対応しています。</p>
<p><b>キャッシュヒット率保証</b>：対象の OpenAI Price Priority / Stable / Premium グループでは、1 日あたりそれぞれ 65%・75%・85% のキャッシュヒット率を保証。基準を下回った場合は差額が自動でクレジット補填され、精算後に利用ダッシュボードで確認できます。</p>
<p><b>特別料金</b>：1 回 US$20 のチャージで 0.015 倍の GPT 特別グループ、US$50 のチャージで 0.1 倍の Claude 特別グループが利用可能。<a href="https://folkbench.com/go/modelflare?source=readme_ja">専用リンク</a>からの登録で US$0.25 のクレジットが付与されます。</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_ja"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_ja"><b>FluxLane</b></a><br>開発チーム向けの API ゲートウェイ。GPT・Claude・Gemini・DeepSeek・GLM に対応し、ポリシールーティング、フェイルオーバー、モデル評価レポートを提供します。中国の企業・大学向けの契約・請求書・振込にも対応。倍率は最低 0.1 倍、新規登録で US$2 分の試用クレジット付き。</td>
</tr>
</table>

スポンサー掲載をご希望の方は、[サービス登録](https://folkbench.com/ja/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-sponsors)から上位プランまたは単独スポンサー枠をご確認ください（審査後に掲載されます）。

<a id="mcp"></a>

## Folkbench MCP

**Claude Code、Codex、Cursor、VS Code** に Folkbench をつなぐと、ブラウザを行き来せずにチャットから日次実測の照会、複数社の比較、トークン量に応じた総額試算、研究記事の検索ができます。すべての回答にアーカイブ日付と出典リンクが付きます。

ローカルで動作する軽量のオープンソース MCP サーバー（stdio 接続・外部依存ゼロ）で、**完全な読み取り専用**です。公開済みの実測データだけを参照するため、推論リクエストの中継やルート変更、新規テストの実行は一切行いません。必要なのは Folkbench MCP キーのみで、モデル提供元の API キーはローカルクライアントに残したまま使えます。

<a id="comparison"></a>

> Folkbench で Modelflare と FluxLane の GPT-6.3 Astra を比較して。コードレビューを 100 回（1 回あたり入力 10 万・出力 2 万トークン）回す場合、どっちが安定していて総額はいくら違う？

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

### クイックスタート

**[ソースをダウンロード](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [キーを作成](https://folkbench.com/ja/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-keys#keys)**　｜　各クライアント設定：[Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **MCP キーを発行**：[Folkbench に登録](https://folkbench.com/register?lang=ja&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-register)してメール認証を済ませ、「マイページ → アクセスキー」からキーを作成します（全文表示は一度限りなのでその場で保管してください）。
2. **ソースを展開して環境変数を設定**：Node.js 22.18+（または 24 LTS）が必要です。リポジトリを展開するだけで動かせるため、**`npm install` は不要**です。クライアント起動時に読める環境変数 `FOLKBENCH_MCP_KEY` にキーを設定します。
3. **クライアント設定へ追加**：パスをローカルの絶対パスに書き換えて設定へ追加します。Codex（`~/.codex/config.toml`）の例：

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **再起動して試す**：クライアントを再起動し、新しいチャットで次のように聞いてみてください。
   > 「Folkbench の最新の日報を見て、実測データがある Claude モデルとそれぞれの測定事業者数を教えて。日付と出典も付けて。」

<a id="tools"></a>

<details>
<summary>8 つの読み取り専用ツールと 3 つの Agent Skills</summary>

| ツール | できること |
| :--- | :--- |
| `get_daily_digest` | 最新または指定日の日報（モデル網羅・新規掲載・最新記事）。`model_id` 指定時は最大 5 社の実測値を取得。 |
| `get_station` | 事業者名やスラッグから対応モデル、グループ、データ安全性、返金条件を確認。 |
| `get_model_rankings` | モデルごとの実測グループ、件数、可用率、安定性、遅延、推定セッション費用を取得。 |
| `compare_relays` | 同一モデルについて 2〜5 社を横並び比較（元の順位を保持）。 |
| `get_integrity` | 同一事業者・モデル・グループ・直結方式の直接プローブ一致数と測定時刻を確認。 |
| `get_prices` | 公式参考価格と各グループの単価を単位・通貨・記録日付きで照合。 |
| `list_snapshots` | 直近 30 日間（北京時間）に公開されたアーカイブ日付とバージョンを一覧表示。 |
| `search_content` | キーワードと言語で Folkbench のブログや研究論文を検索し、要約とリンクを取得。 |

必要なフォルダごとクライアントのスキルディレクトリに配置すると、[日報比較（folkbench-daily）](skills/folkbench-daily/SKILL.md)、[料金比較（folkbench-compare）](skills/folkbench-compare/SKILL.md)、[論文検索（folkbench-research）](skills/folkbench-research/SKILL.md)の 3 つのスキルも使えます。

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

</details>

<details>
<summary>更新タイミング・比較条件・利用上限</summary>

- **更新と Telegram の違い**：Telegram グループは北京時間 10:00・18:00 にモデルを輪番で紹介するのに対し、MCP は[日次アーカイブ](https://folkbench.com/data/v1/daily.json)から好きなモデルをオンデマンドで取得します。アーカイブは毎日 20:30 に更新を試み、変更がない場合や失敗時は前回版を維持します（公開日は[履歴一覧](https://folkbench.com/data/v1/history.json)を参照）。
- **比較・引用ルール**：実測比較の対象は、公開済みの可用率と 3 件以上の測定サンプルがあるルートのみです（価格のみ掲載のグループは料金検索時に分けて表示されます）。掲載順には提携・編集上の調整が含まれる場合があるため、モデル・グループ・測定期間・単位を確認してください。引用時は Folkbench・日付・バージョン・出典リンクを明記してください。
- **料金と利用枠**：初期版は無料で、Web のクイックテストとは別枠です。1 アカウントにつき有効キー **3 本**まで、共有枠は **毎分 30 回・毎日 500 回・同時 3 件**（北京時間 0:00 リセット）。ハンドシェイクとツール一覧取得は対象外、受理されたツール呼び出しは失敗時も含めカウントされます。履歴は引数・応答を除き 30 日間保持されます。

</details>

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · コードとスキルは [Apache-2.0](LICENSE)、公開データは [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（Folkbench の名称・ロゴ・ブランド素材および第三者素材は対象外です）。

<p align="center"><b><a href="https://folkbench.com/ja/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=ja-footer">folkbench.com ↗</a></b></p>
