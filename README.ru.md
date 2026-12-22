<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Ежедневные отчёты, сравнение провайдеров и навыки агентов">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/ru/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Спонсоры](#sponsors) · [Folkbench MCP](#mcp) · [Настроить MCP](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md) · [Español](README.es.md) · **Русский**

</div>

# Folkbench · Сравнение качества и цен API для ИИ

[Folkbench](https://folkbench.com/ru/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-home) измеряет качество работы сервисов, которые дают доступ к Claude, GPT и Gemini через API. Выберите точную версию модели для Claude Code, Codex или своего приложения и сравните доступность, стабильность, время до первого токена и цены отдельных групп.

[Рейтинг](https://folkbench.com/ru/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-rankings) · [Сравнение](https://folkbench.com/ru/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-compare) · [Проверки моделей](https://folkbench.com/ru/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-arena) · [Быстрый тест](https://folkbench.com/ru/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-quick-test) · [Исследования](https://folkbench.com/ru/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-research)

<details>
<summary>Каталог, результаты замеров и методика</summary>

- Найдите нужную модель в [каталоге](https://folkbench.com/ru/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-stations) и [сравните поставщиков](https://folkbench.com/ru/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-compare).
- Для долгих задач проверьте [стабильность](https://folkbench.com/ru/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-stability), [задержку](https://folkbench.com/ru/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-latency) и [стоимость сессии](https://folkbench.com/ru/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-cost).
- Подробнее о проверках рассказывают [методика](https://folkbench.com/ru/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-methods), [блог](https://folkbench.com/ru/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-blog) и [исследования](https://folkbench.com/ru/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-research).

[Быстрая проверка](https://folkbench.com/ru/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-quick-test) позволяет проверить собственное подключение. Гостям доступны две проверки в день. После [регистрации и входа](https://folkbench.com/register?lang=ru&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-register) доступны пять. Лимит MCP учитывается отдельно.

</details>

<a id="sponsors"></a>

## Спонсоры

Эти сервисы поддерживают Folkbench. Описания и предложения предоставлены спонсорами. Условия уточняйте на сайтах компаний. По ссылкам возможна комиссия. Спонсорские места показаны отдельно от рейтингов по результатам измерений.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_ru"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td><a href="https://folkbench.com/go/modelflare?source=readme_ru"><b>Modelflare</b></a><br>Сервис американской компании Havenbyte LLC поддерживает GPT, Claude, Gemini, Grok и более 40 моделей для изображений и видео. Есть резервные маршруты и журнал расходов. В отдельных группах OpenAI предлагается компенсация при доле попаданий в кеш ниже 65 %, 75 % или 85 %. Первое пополнение на US$20 открывает тариф GPT с коэффициентом 0,015, на US$50 — Claude с коэффициентом 0,03.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_ru"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_ru"><b>FluxLane</b></a><br>Шлюз для команд, работающих с GPT, Claude, Gemini, DeepSeek и GLM. Есть правила маршрутизации, резервные каналы и отчёты об испытаниях. Для компаний и вузов Китая доступны договоры, счета и безналичная оплата. Коэффициенты от 0,1, новым пользователям предлагается US$2 для пробы.</td>
</tr>
</table>

Расширенный тариф включает размещение в README. [Зарегистрируйте сервис](https://folkbench.com/ru/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-sponsors), сохраните материалы на китайском и английском и отправьте заявку. Команда проверит их и добавит описание вручную.

<a id="mcp"></a>

## Folkbench MCP

Спросите в **Claude Code, Codex, Cursor или VS Code**, какой маршрут стабильнее и сколько будет стоить ваша задача. Folkbench MCP получает опубликованные замеры и цены. Ассистент сравнивает их, считает стоимость и указывает источник.

<a id="comparison"></a>

> Сравни через Folkbench группы AiCode и Khala для GPT-6.3 Astra. Какая группа стабильнее? Сколько я доплачу за 100 000 входных и 20 000 выходных токенов?

**Пример ответа** · В [архиве за 21 декабря 2026 года](https://folkbench.com/data/v1/daily/2026-12-21.json) доступность обеих групп составила 100 %. Стабильность `GPT 高速稳定组` у Khala составила **90,82 %** (47 замеров), а `018 OpenAI 不降智` у AiCode — **84,81 %** (48 замеров). Расчётная стоимость — 0,320 и 0,288 CNY соответственно. У Khala **на 0,032 CNY дороже за задачу**. Окна наблюдения сдвинуты на полчаса. Скидки за кеширование, повторы и сборы не учтены.

<details>
<summary>Посмотреть замеры, расчёт и источник</summary>

В [архиве за 21 декабря 2026 года](https://folkbench.com/data/v1/daily/2026-12-21.json) есть замеры восьми поставщиков [GPT-6.3 Astra](https://folkbench.com/ru/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-model). Ниже указаны исходные места и названия двух групп.

| Поставщик и группа | Доступность | Замеры | Стабильность | Совпадения | Ввод / вывод |
| :--- | ---: | ---: | ---: | ---: | ---: |
| #2 [AiCode](https://folkbench.com/ru/services/aicode?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-aicode) · `018 OpenAI 不降智` | 100 % | 48 | 84,81 % | 19/30 | 1,44 / 7,20 |
| #3 [Khala](https://folkbench.com/ru/services/khala?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-khala) · `GPT 高速稳定组` | 100 % | 47 | 90,82 % | 19/30 | 1,60 / 8,00 |

Цены указаны в юанях за миллион токенов. Для 100 000 входных и 20 000 выходных токенов расчётная стоимость составит **0,288 CNY** в AiCode и **0,320 CNY** в Khala. Скидки за кеширование, повторы и дополнительные сборы не учтены.

Разница в цене составляет 0,032 CNY. Стабильность Khala в этой выборке выше на 6,01 процентного пункта. Окна наблюдения смещены на полчаса. Если из-за прерывания придётся повторить всю работу, стоит запустить одну задачу в обеих группах. По 19 совпадениям из 30 ответов нельзя установить подмену модели.

Версия архива `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`

Аргументы для `compare_relays`. Через 30 дней данные можно проверить по ссылке на архив выше.

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["aicode","khala"]}
```

</details>

<a id="quickstart"></a>

### Быстрый старт

**[Скачать код](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Создать ключ](https://folkbench.com/ru/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-keys#keys)**

[Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. [Зарегистрируйтесь на Folkbench](https://folkbench.com/register?lang=ru&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-register) и подтвердите почту. В разделе «Личный кабинет → Ключи доступа» создайте ключ и сразу сохраните его. Он отображается один раз.
2. Скачайте и распакуйте репозиторий. Нужен Node.js 22.18+ или 24 LTS. Сохраните ключ в переменной окружения `FOLKBENCH_MCP_KEY`, доступной клиенту.
3. Замените путь в примере абсолютным путём к файлу. Ключ поставщика модели не нужен. Не передавайте секреты в чате и не добавляйте их в репозиторий.
4. Перезапустите клиент и спросите «Какие модели Claude есть в последнем отчёте Folkbench? Сколько поставщиков проверено для каждой? Укажи дату и источник».

<details>
<summary>Codex · ~/.codex/config.toml</summary>

Для Codex добавьте в `~/.codex/config.toml` следующую запись.

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

</details>

Локальный сервер подключается через stdio и только читает опубликованные данные. Он не пересылает запросы моделям, не меняет маршруты и не запускает новые тесты.

<a id="tools"></a>

<details>
<summary>Восемь инструментов для чтения и навыки</summary>

| Инструмент | Что можно узнать |
| --- | --- |
| `get_daily_digest` | Охват, новые сервисы и статьи. Для выбранной модели доступно до пяти измеренных маршрутов. |
| `get_station` | Модели и группы, уровень защиты данных и условия возврата. |
| `get_model_rankings` | Доступность, стабильность, задержка и оценка стоимости сессии. |
| `compare_relays` | Сравнение от двух до пяти поставщиков одной модели. |
| `get_integrity` | Совпадения и время проверок в одной группе, модели и протоколе прямого подключения. |
| `get_prices` | Официальные ориентиры и тарифы групп с единицами измерения и валютами. |
| `list_snapshots` | Даты выпусков за последние 30 календарных дней. |
| `search_content` | Статьи и исследования по ключевым словам и языку. |

Для использования навыков [ежедневного отчёта](skills/folkbench-daily/SKILL.md), [сравнения](skills/folkbench-compare/SKILL.md) и [поиска публикаций](skills/folkbench-research/SKILL.md) поместите папки целиком в каталог клиента.

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

</details>

<details>
<summary>Обновления и лимиты</summary>

Telegram публикует сводки по разным моделям в 10:00 и 18:00 по пекинскому времени. MCP читает [ежедневный архив](https://folkbench.com/data/v1/daily.json) по запросу. В 20:30 начинается публикация. Если изменений нет или произошла ошибка, остаётся предыдущий выпуск. Сверяйтесь со [списком дат](https://folkbench.com/data/v1/history.json).

В сравнение входят опубликованные результаты с измеренной доступностью и минимум тремя наблюдениями. На порядок могут влиять коммерческие условия и редакционные решения. Цена может присутствовать и без замеров. При цитировании укажите Folkbench, дату, версию и ссылку на источник.

Первая версия бесплатна. У аккаунта до трёх активных ключей с общими лимитами в 30 вызовов в минуту, 500 в сутки и три одновременно. Суточный лимит обновляется в полночь по Пекину. Подключение и список инструментов не расходуют квоту. Принятые вызовы учитываются даже при сбое. Журнал хранится 30 дней без аргументов и ответов.

</details>

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · Код и навыки распространяются по [Apache-2.0](LICENSE), открытые данные по [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Названия, логотипы, фирменная графика и сторонние материалы исключены.

<p align="center"><b><a href="https://folkbench.com/ru/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=ru-footer">folkbench.com ↗</a></b></p>
