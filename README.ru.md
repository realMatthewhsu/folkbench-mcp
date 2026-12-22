<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Ежедневные отчёты, сравнение провайдеров и навыки агентов">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/ru/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Спонсоры](#sponsors) · [Folkbench MCP](#mcp) · [Быстрый старт](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · **Русский** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench · Замеры и сравнение цен API-шлюзов для ИИ

При работе с Claude, GPT и Gemini через сторонние API-шлюзы даже одна и та же модель может вести себя совершенно по-разному: скорость ответа, стабильность на долгих задачах и итоговый чек сильно зависят от провайдера и тарифной группы. [Folkbench](https://folkbench.com/ru/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-home) ежедневно замеряет доступность, задержку, цены и соответствие моделей. Вы можете смотреть рейтинги на сайте, проверять собственный эндпоинт или подключить [Folkbench MCP](#mcp), чтобы сравнивать маршруты и считать расходы прямо из чата вашего код-ассистента.

[Рейтинг](https://folkbench.com/ru/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-rankings) · [Сравнение](https://folkbench.com/ru/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-compare) · [Проверки моделей](https://folkbench.com/ru/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-arena) · [Быстрый тест](https://folkbench.com/ru/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-quick-test) · [Исследования](https://folkbench.com/ru/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-research)

<details>
<summary>Быстрые переходы: каталог, рейтинги, быстрый тест и методика</summary>

- Найти провайдеров под нужную модель: [каталог](https://folkbench.com/ru/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-stations) и [сравнение поставщиков](https://folkbench.com/ru/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-compare).
- Оценить долгие задачи и стоимость: [стабильность](https://folkbench.com/ru/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-stability), [задержка](https://folkbench.com/ru/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-latency) и [стоимость сессии](https://folkbench.com/ru/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-cost).
- Разобраться в деталях экспериментов: [методика](https://folkbench.com/ru/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-methods), [блог](https://folkbench.com/ru/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-blog) и [исследования](https://folkbench.com/ru/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-research).

Нужно проверить уже используемый маршрут? Откройте [быструю проверку](https://folkbench.com/ru/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-quick-test): без входа доступны 2 проверки в день, после [регистрации и входа](https://folkbench.com/register?lang=ru&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-register) — 5 в день (лимит не связан с MCP).

</details>

<a id="sponsors"></a>

## Спонсоры

Эти провайдеры поддерживают ежедневные замеры и работу Folkbench. Описания и акции предоставлены самими спонсорами (актуальные условия уточняйте на их сайтах; ссылки могут содержать партнёрскую комиссию). Спонсорский блок полностью отделён от рейтингов по замерам.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_ru"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_ru"><b>Modelflare</b></a> — ИИ-шлюз от зарегистрированной в США компании Havenbyte LLC: более 80 моделей на одной платформе (GPT, Claude, Gemini, Grok, генерация изображений и видео), открытый для партнёрств и корпоративных клиентов по всему миру.</p>
<p><b>Гарантия попаданий в кеш:</b> для отдельных групп OpenAI (Price Priority, Stable и Premium) гарантируется суточная доля попаданий в кеш 65 %, 75 % и 85 % соответственно. Если подходящие запросы не дотягивают до цели, разница автоматически компенсируется на баланс и видна в панели использования после расчёта.</p>
<p><b>Специальные тарифы:</b> разовое пополнение от 20 долларов США открывает спецгруппу GPT (коэффициент 0,015×), от 50 долларов США — спецгруппу Claude (0,1×). Регистрация по <a href="https://folkbench.com/go/modelflare?source=readme_ru">этой специальной ссылке</a> даёт 0,25 доллара США на баланс.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_ru"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_ru"><b>FluxLane</b></a><br>API-шлюз для разработчиков и команд, работающих с GPT, Claude, Gemini, DeepSeek и GLM: правила маршрутизации, резервные маршруты и отчёты проверок моделей. Для компаний и вузов Китая доступны договоры, счета и безналичная оплата. Коэффициенты от 0,1×, новым пользователям — US$2 для тестирования.</td>
</tr>
</table>

Интересует размещение спонсора в README? Подробности о расширенном тарифе — на странице [регистрации сервиса](https://folkbench.com/ru/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-sponsors) (публикация после проверки).

<a id="mcp"></a>

## Folkbench MCP

Подключите Folkbench к **Claude Code, Codex, Cursor или VS Code**, чтобы прямо в чате смотреть ежедневные замеры, сравнивать провайдеров, прикидывать стоимость под ваш объём токенов или искать исследования Folkbench — каждая цифра приходит с датой архива и ссылкой на источник.

Это лёгкий open-source MCP-сервер, работающий локально по stdio без сторонних зависимостей, **строго в режиме чтения**: он только запрашивает опубликованные данные Folkbench, не проксирует запросы к моделям, не меняет ваши маршруты и не запускает новых тестов. Нужен лишь ключ Folkbench MCP — ваши API-ключи от провайдеров остаются в локальном клиенте.

<a id="comparison"></a>

> Сравни через Folkbench GPT-6.3 Astra у Modelflare и FluxLane. Планирую 100 код-ревью по ~100 000 входных и 20 000 выходных токенов каждое — какая группа стабильнее и какая разница по бюджету?

**Пример ответа**: по [замерам за 21 декабря 2026 года](https://folkbench.com/data/v1/daily/2026-12-21.json), **стабильность у Modelflare выше на 14,10 процентного пункта**, а доступность выше у FluxLane. По тарифам того дня 100 проверок выходят примерно **на 0,06 юаня дешевле** у Modelflare.

| Сервис и группа | Замеры | Доступность | Стабильность | Оценка (100 проверок) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/ru/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-modelflare) · `openai-first-topup` | 157 | 98,09 % | 95,45 % | 15,94 CNY |
| [FluxLane](https://folkbench.com/ru/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100 % | 81,35 % | 16,00 CNY |

<details>
<summary>Показать расчёт, позиции в рейтинге и результаты проверок</summary>

Обе группы [GPT-6.3 Astra](https://folkbench.com/ru/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-model) измерялись в одном 24-часовом окне: с 13:00 20 декабря до 13:00 21 декабря (UTC). Цены в CNY за миллион токенов:

| Место | Сервис | Вход | Выход | Совпадения / сопоставимые |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689 / 690 |
| 6 | FluxLane | 0,80 | 4,00 | Нет данных |

100 проверок — это 10 млн входных и 2 млн выходных токенов, посчитанных по неокруглённым тарифам (без кеш-скидок, повторов и доп. комиссий):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

Прямая проверка Modelflare прошла 21 декабря в 00:15 UTC; в этом архиве нет сопоставимой прямой проверки для указанной группы FluxLane.

- Версия архива: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Аргументы `compare_relays` (спустя 30 дней сверяйтесь с архивом JSON выше; свежие даты выбирайте через `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

### Быстрый старт

**[Скачать код](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Создать ключ](https://folkbench.com/ru/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-keys#keys)**　|　Шаблоны клиентов: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **Получите MCP-ключ:** [зарегистрируйтесь на Folkbench](https://folkbench.com/register?lang=ru&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-register), подтвердите почту и создайте ключ в разделе **Личный кабинет → Ключи доступа** (полный ключ показывается один раз, сразу сохраните его).
2. **Распакуйте и задайте переменную окружения:** нужен Node.js 22.18+ (или 24 LTS). Просто скачайте и распакуйте репозиторий — **`npm install` и сборка не нужны**. Передайте ключ через переменную окружения `FOLKBENCH_MCP_KEY`, доступную вашему клиенту.
3. **Добавьте в конфиг клиента:** подставьте свой абсолютный путь к `src/server.ts`. Например, для Codex (`~/.codex/config.toml`):

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **Перезапустите и проверьте:** откройте новый чат и спросите:
   > «Посмотри последний ежедневный отчёт Folkbench: какие модели Claude сейчас с замерами, сколько провайдеров по каждой, и укажи дату архива и источник.»

<a id="tools"></a>

<details>
<summary>8 инструментов только для чтения и 3 Agent Skills</summary>

| Инструмент | Что делает |
| :--- | :--- |
| `get_daily_digest` | Ежедневный отчёт: охват моделей, новые шлюзы и свежие статьи (с `model_id` — до 5 измеренных провайдеров). |
| `get_station` | Данные по провайдеру: модели, группы, уровень защиты данных и условия возврата. |
| `get_model_rankings` | Измеренные группы модели: выборка, доступность, стабильность, задержка и оценка стоимости сессии. |
| `compare_relays` | Сравнение 2–5 провайдеров по одной модели с сохранением исходных позиций в рейтинге. |
| `get_integrity` | Прямые проверки соответствия для конкретной группы, модели и протокола с отметкой времени. |
| `get_prices` | Официальные ориентиры и тарифы групп с валютой, единицей измерения и датой. |
| `list_snapshots` | Даты и версии архивов за последние 30 календарных дней (по Пекину). |
| `search_content` | Поиск статей блога и исследований по языку и ключевым словам со ссылками. |

Для готовых сценариев [ежедневного сравнения](skills/folkbench-daily/SKILL.md), [расчёта бюджета](skills/folkbench-compare/SKILL.md) и [поиска исследований](skills/folkbench-research/SKILL.md) скопируйте нужные папки целиком в каталог навыков клиента:

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

</details>

<details>
<summary>Обновления, правила сравнения и лимиты</summary>

- **Архив vs. Telegram:** Telegram-группа публикует модели по очереди в 10:00 и 18:00 (по Пекину), а MCP читает [ежедневный архив](https://folkbench.com/data/v1/daily.json) по запросу для любой выбранной модели. Обновление запускается в 20:30 и оставляет предыдущий выпуск, если данные не менялись или публикация не прошла (см. [список дат](https://folkbench.com/data/v1/history.json)).
- **Правила сравнения и цитирования:** в сравнение замеров попадают только опубликованные маршруты с измеренной доступностью и минимум 3 наблюдениями (тарифы без замеров выводятся отдельно при запросе цен). Порядок в рейтинге может учитывать коммерческие и редакционные факторы; при цитировании указывайте Folkbench, дату, версию и ссылку на источник.
- **Условия и квоты:** первая версия бесплатна и не расходует лимит веб-проверок. На подтверждённый аккаунт доступно до **3 активных ключей** с общим лимитом **30 вызовов/мин, 500/сутки и 3 одновременно** (сброс в полночь по Пекину). Рукопожатие и список инструментов бесплатны; принятые вызовы учитываются даже при ошибке. Журнал хранится 30 дней без аргументов и ответов.

</details>

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · Код и навыки — [Apache-2.0](LICENSE), открытые данные — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (название, логотипы, фирменная графика Folkbench и сторонние материалы исключены).

<p align="center"><b><a href="https://folkbench.com/ru/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=ru-footer">folkbench.com ↗</a></b></p>
