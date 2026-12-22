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
<td><a href="https://folkbench.com/go/modelflare?source=readme_ja"><b>Modelflare</b></a><br>米国の Havenbyte LLC が運営。GPT、Claude、Gemini、Grok や40種類以上の画像・動画モデルに対応。予備の経路を設定でき、ログで応答時間や費用を確認できます。一部の OpenAI グループはキャッシュヒット率が各基準（65%、75%、85%）を下回ると補償があります。初回入金額が US$20 なら GPT の0.015倍、US$50 なら Claude の0.03倍の料金グループを利用できます。</td>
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

> Folkbench で GPT-6.3 Astra の AiCode と Khala を比較して。安定性が高いのはどちら？入力10万、出力2万トークンなら差額はいくら？

**回答例**　[2026年12月21日の記録](https://folkbench.com/data/v1/daily/2026-12-21.json)では、可用率はどちらも100%です。安定性は Khala の `GPT 高速稳定组` が **90.82%**（47件）、AiCode の `018 OpenAI 不降智` が **84.81%**（48件）でした。推定額はそれぞれ0.320元と0.288元で、Khala のほうが **1回当たり0.032元**高くなります。測定期間には30分のずれがあります。キャッシュ割引、再試行、追加費用は含みません。

<details>
<summary>測定値、料金の計算、出典を確認する</summary>

[2026年12月21日の記録](https://folkbench.com/data/v1/daily/2026-12-21.json)には、[GPT-6.3 Astra](https://folkbench.com/ja/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-example-model) の実測値を持つ8社が掲載されています。次の2件は当時の順位とグループ名です。

| サービスとグループ | 可用率 | 検体数 | 安定性 | プローブ一致数 | 入力 / 出力 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| #2 [AiCode](https://folkbench.com/ja/services/aicode?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-example-aicode) · `018 OpenAI 不降智` | 100% | 48 | 84.81% | 19/30 | 1.44 / 7.20 |
| #3 [Khala](https://folkbench.com/ja/services/khala?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-example-khala) · `GPT 高速稳定组` | 100% | 47 | 90.82% | 19/30 | 1.60 / 8.00 |

単価は100万トークン当たりの人民元です。入力10万、出力2万トークンなら AiCode は **0.288元**、Khala は **0.320元**。キャッシュ割引、再試行、追加費用は含みません。

安定性は Khala が 6.01 ポイント上回りました。測定期間には30分のずれがあり、各グループの検体は50件未満です。中断で損失が出る作業なら、実際のタスクを両方で試す価値があります。19/30 という一致数だけでモデルの入れ替えは判断できません。

記録のバージョン `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`

`compare_relays` の引数例です。30日を過ぎた場合は上記の記録をご覧ください。

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["aicode","khala"]}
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
