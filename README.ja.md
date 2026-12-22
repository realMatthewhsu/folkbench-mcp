<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/ja/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[AI API ランキング](https://folkbench.com/ja/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-rankings) · [モデルの挙動を確認](https://folkbench.com/ja/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-arena) · [アカウント登録](https://folkbench.com/register?lang=ja&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-register) · [MCP の接続](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · **日本語** · [Español](README.es.md) · [Русский](README.ru.md)

</div>

# Folkbench MCP · AI API の実測データ、料金比較、日報

**可用率がどちらも 100% なら、長時間のコーディングにはどの経路を選ぶべきでしょうか。**

[Folkbench](https://folkbench.com/ja/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-home) は AI モデルを提供する API 中継サービスの評価サイトです。同じモデルでも、事業者や料金グループによって結果は変わります。可用率、安定性、応答時間、検体数と料金をまとめて比較できます。

Folkbench MCP は Model Context Protocol を使って、Codex や Claude Code などのローカルクライアントから公開データを調べるためのツールです。

> GPT-6.3 Astra の最新の日報を調べて。可用率、安定性、検体数を並べ、料金が不明な項目と出典を示して。

登録とメール認証を済ませてから、[マイページ](https://folkbench.com/ja/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-keys#keys)でキーを作成してください。公開ランキングはログインせずに閲覧できます。

## 目的別の入口

- モデルを扱うサービスを探すなら[中継サービス一覧](https://folkbench.com/ja/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-stations)と[比較ページ](https://folkbench.com/ja/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-compare)。
- 長時間の処理なら[安定性](https://folkbench.com/ja/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-stability)、[応答速度](https://folkbench.com/ja/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-latency)、[セッション費用](https://folkbench.com/ja/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-cost)。
- 判定条件や実験の詳細は[評価方法](https://folkbench.com/ja/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-methods)、[ブログ](https://folkbench.com/ja/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-blog)、[研究論文](https://folkbench.com/ja/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-research)。

[クイックテスト](https://folkbench.com/ja/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-quick-test)で自分の接続先も確認できます。ゲストは1日2回、[登録してログイン](https://folkbench.com/register?lang=ja&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-register)すると1日5回です。MCP とは別枠です。

## 公開データで確かめる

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

<a id="quickstart"></a>

## 接続方法

1. [Folkbench に登録](https://folkbench.com/register?lang=ja&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ja-register)してメールを認証します。「マイページ → アクセスキー」でキーを作成します。表示は一度だけです。
2. Node.js 22.18+ または 24 LTS を用意し、リポジトリをダウンロードして展開します。クライアントが参照できる環境変数 `FOLKBENCH_MCP_KEY` にキーを保存します。
3. 設定例のパスを実際の絶対パスに変更し、クライアントを再起動します。モデル提供元の API キーは不要です。秘密情報をチャットやリポジトリに載せないでください。

[Codex · Claude Code · Cursor · VS Code](docs/clients.md)

Codex の `~/.codex/config.toml` に追加する設定です。

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

## 読み取り専用ツールとスキル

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

## 公開時刻と利用上限

Telegram は北京時間の10時と18時にモデルを順番に取り上げます。MCP は[日次記録](https://folkbench.com/data/v1/daily.json)を指定して取得します。毎日20時30分に更新を試み、内容に変更がない場合や失敗時は前回の記録が残ります。[公開日一覧](https://folkbench.com/data/v1/history.json)をご確認ください。

実測比較には公開済みの可用率と3件以上の検体が必要です。掲載順には提携条件や運営上の調整が反映される場合があります。料金のみの掲載と実測値を区別し、引用には Folkbench、日付、バージョン、出典リンクを添えてください。

初期版は無料です。1アカウントで有効なキーは3個まで。合計で毎分30回、毎日500回、同時3件までです。北京時間の午前0時に日次枠が更新されます。接続とツール一覧の取得は対象外です。受理後に失敗した呼び出しは回数に含まれます。引数と応答を除いた履歴を30日間保存します。

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · プログラムとスキルは [Apache-2.0](LICENSE) · 公開データは [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。名称、ロゴ、ブランド画像および第三者の素材は対象外です。

<p align="center"><b><a href="https://folkbench.com/ja/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=ja-footer">folkbench.com ↗</a></b></p>
