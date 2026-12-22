<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · 日報、API 中継サービスの比較、エージェントスキル">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/ja/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[スポンサー](#sponsors) · [Folkbench MCP](#mcp) · [接続方法](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · **日本語** · [Español](README.es.md) · [Русский](README.ru.md)

</div>

# Folkbench · AI API の実測と料金比較

[Folkbench](https://folkbench.com/ja/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-home) は、Claude、GPT、Gemini の API 中継サービスを実測する評価サイトです。Claude Code や Codex、自作アプリで使うモデルを選び、事業者や料金グループごとの可用率、安定性、最初のトークンが届くまでの時間、料金を比較できます。

[ランキング](https://folkbench.com/ja/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-rankings) · [事業者の比較](https://folkbench.com/ja/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-compare) · [モデルの挙動](https://folkbench.com/ja/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-arena) · [クイックテスト](https://folkbench.com/ja/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-quick-test) · [研究論文](https://folkbench.com/ja/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-research)

<details>
<summary>中継サービスの一覧、測定項目、評価方法</summary>

- モデルを扱うサービスを探すなら[中継サービス一覧](https://folkbench.com/ja/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-stations)と[比較ページ](https://folkbench.com/ja/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-compare)。
- 長時間の処理なら[安定性](https://folkbench.com/ja/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-stability)、[応答速度](https://folkbench.com/ja/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-latency)、[セッション費用](https://folkbench.com/ja/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-cost)。
- 判定条件や実験の詳細は[評価方法](https://folkbench.com/ja/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-methods)、[ブログ](https://folkbench.com/ja/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-blog)、[研究論文](https://folkbench.com/ja/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-research)。

[クイックテスト](https://folkbench.com/ja/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-quick-test)で自分の接続先も確認できます。ゲストは1日2回、[登録してログイン](https://folkbench.com/register?lang=ja&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-register)すると1日5回です。MCP とは別枠です。

</details>

<a id="sponsors"></a>

## スポンサー

以下は Folkbench を支援するスポンサーの紹介です。内容と特典は各社の提供で、適用条件は各サイトでご確認ください。リンク経由で手数料が発生する場合があります。スポンサー枠と実測ランキングは別々に掲載します。

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_ja"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_ja"><b>Modelflare</b></a> は、米国で登記された Havenbyte LLC が運営する信頼性の高い AI ゲートウェイです。GPT、Claude、Gemini、Grok のほか、画像・動画生成モデルを含む80種類以上のモデルをひとつのプラットフォームから利用できます。世界各地からの業務提携のご提案や法人のお問い合わせを歓迎します。</p>
<p><b>キャッシュヒット率保証</b>　OpenAI の Price Priority、Stable、Premium の対象グループでは、1日ごとのキャッシュヒット率をそれぞれ65%、75%、85%保証します。対象リクエストのヒット率が基準に届かなかった場合、Modelflare が差額をクレジットで補填します。精算後、利用状況ダッシュボードで補填額を確認できます。</p>
<p><b>特別料金</b>　1回のチャージ額が US$20 で料金倍率 0.015 倍の GPT 特別料金グループ、US$50 で料金倍率 0.1 倍の Claude 特別料金グループが利用可能になります。<a href="https://folkbench.com/go/modelflare?source=readme_ja">こちらの専用リンク</a>から登録すると、US$0.25 分のクレジットを受け取れます。</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_ja"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_ja"><b>FluxLane</b></a><br>開発チーム向けの API ゲートウェイ。GPT、Claude、Gemini、DeepSeek、GLM に対応し、条件別の経路選択、障害時の切り替え、評価レポートを提供します。中国の企業や大学向けの契約・請求書・振込に対応。料金倍率は最低0.1倍で、新規登録時に US$2 分の試用枠があります。</td>
</tr>
</table>

上位プランには README のスポンサー枠が含まれます。[サービスを登録](https://folkbench.com/ja/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-sponsors)し、管理画面で中国語と英語の紹介文を保存して申請すると、運営チームが確認して手動で掲載します。

<a id="mcp"></a>

## Folkbench MCP

**Claude Code、Codex、Cursor、VS Code** のチャットで、安定性の高い経路や自分の利用量での料金を質問できます。Folkbench MCP が公開済みの測定値や単価を取得し、アシスタントが計算と比較を行い、出典を示します。

<a id="comparison"></a>

> Folkbench で Modelflare と FluxLane の GPT-6.3 Astra を比較して。コードレビューを100回、毎回入力10万・出力2万トークンで実行すると、どちらのグループが安定していて、総額はいくら違う？

**回答例**　[2026年12月21日の実測](https://folkbench.com/data/v1/daily/2026-12-21.json)では、**安定性は Modelflare が14.10ポイント上**で、可用率は FluxLane が上回りました。当日の単価なら100回の合計で Modelflare が約 **0.06元**安くなります。

| サービスとグループ | 測定件数 | 可用率 | 安定性 | 100回分の推定額 |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/ja/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-example-modelflare) · `openai-first-topup` | 157 | 98.09% | 95.45% | 15.94元 |
| [FluxLane](https://folkbench.com/ja/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81.35% | 16.00元 |

<details>
<summary>計算方法、掲載順位、プローブの結果を見る</summary>

[GPT-6.3 Astra](https://folkbench.com/ja/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-example-model) の測定期間は両グループとも12月20日13:00から21日13:00まで（UTC）です。単価は100万トークン当たりの人民元です。

| 順位 | サービス | 入力 | 出力 | プローブ一致数 / 比較可能な回答数 |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0.7968 | 3.984 | 689/690 |
| 6 | FluxLane | 0.80 | 4.00 | データなし |

100回の合計は入力1,000万、出力200万トークンです。丸める前の単価を使い、キャッシュ割引、再試行、追加費用は含めていません。

- Modelflare · `10 × 0.7968 + 2 × 3.984 = 15.936元`
- FluxLane · `10 × 0.80 + 2 × 4.00 = 16.00元`

Modelflare のプローブは12月21日00:15（UTC）に測定されました。この期間の記録には、FluxLane の該当グループで比較できる直接接続のプローブ結果がありません。

記録のバージョン `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`

以下は `compare_relays` に渡す引数です。30日を過ぎたら上記の記録をご覧ください。最近の結果を調べるには `list_snapshots` で公開日を選びます。

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

### クイックスタート

**[ソースをダウンロード](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [キーを作成](https://folkbench.com/ja/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-keys#keys)**

[Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. [Folkbench に登録](https://folkbench.com/register?lang=ja&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-register)してメールを認証します。「マイページ → アクセスキー」でキーを作成します。表示は一度だけです。
2. Node.js 22.18+ または 24 LTS を用意し、リポジトリをダウンロードして展開します。クライアントが参照できる環境変数 `FOLKBENCH_MCP_KEY` にキーを保存します。
3. 設定例のパスを実際の絶対パスに変更します。モデル提供元の API キーは不要です。秘密情報をチャットやリポジトリに載せないでください。
4. クライアントを再起動し、「Folkbench の最新の日報から、実測値がある Claude のモデルとそれぞれの測定事業者数、日付、出典を教えて」と質問します。

<details>
<summary>Codex · ~/.codex/config.toml</summary>

Codex の `~/.codex/config.toml` に追加する設定です。

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

</details>

ローカルの MCP サーバーは stdio で接続します。公開データの読み取り専用で、モデルへの送信、経路の変更、新規テストは行いません。

<a id="tools"></a>

<details>
<summary>8つの読み取り専用ツールとスキル</summary>

| ツール | 用途 |
| --- | --- |
| `get_daily_digest` | 対象モデル、新規掲載、最近の記事。モデル指定時は最大5社の実測値 |
| `get_station` | 中継サービス、グループ、安全性、返金条件 |
| `get_model_rankings` | モデル別の可用率、安定性、遅延と費用 |
| `compare_relays` | 同じモデルの2〜5社を比較 |
| `get_integrity` | 同一モデル、グループ、直結方式の一致数と測定時刻 |
| `get_prices` | 公式参考価格と各グループの料金、単位、通貨 |
| `list_snapshots` | 直近30日間に公開された記録 |
| `search_content` | 言語とキーワードで記事や論文を検索 |

必要なフォルダーを丸ごと配置すると、[日報](skills/folkbench-daily/SKILL.md)、[料金と品質の比較](skills/folkbench-compare/SKILL.md)、[論文検索](skills/folkbench-research/SKILL.md)を利用できます。

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

</details>

<details>
<summary>更新時刻と利用上限</summary>

Telegram は北京時間の10時と18時にモデルを順番に取り上げます。MCP は[日次記録](https://folkbench.com/data/v1/daily.json)を指定して取得します。毎日20時30分に更新を試み、内容に変更がない場合や失敗時は前回の記録が残ります。[公開日一覧](https://folkbench.com/data/v1/history.json)をご確認ください。

実測比較には公開済みの可用率と3件以上の検体が必要です。掲載順には提携条件や運営上の調整が反映される場合があります。料金のみの掲載と実測値を区別し、引用には Folkbench、日付、バージョン、出典リンクを添えてください。

初期版は無料です。1アカウントで有効なキーは3個まで。合計で毎分30回、毎日500回、同時3件までです。北京時間の午前0時に日次枠が更新されます。接続とツール一覧の取得は対象外です。受理後に失敗した呼び出しは回数に含まれます。引数と応答を除いた履歴を30日間保存します。

</details>

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · プログラムとスキルは [Apache-2.0](LICENSE) · 公開データは [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。名称、ロゴ、ブランド画像および第三者の素材は対象外です。

<p align="center"><b><a href="https://folkbench.com/ja/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=ja-footer">folkbench.com ↗</a></b></p>
