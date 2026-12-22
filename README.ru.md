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
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_ru"><b>Modelflare</b></a> — надёжный ИИ-шлюз под управлением Havenbyte LLC, компании, зарегистрированной в США. На одной платформе доступно более 80 моделей, включая GPT, Claude, Gemini, Grok и модели для генерации изображений и видео. Мы приветствуем предложения о сотрудничестве и запросы от компаний со всего мира.</p>
<p><b>Гарантия доли попаданий в кеш</b> · Для отдельных групп OpenAI категорий Price Priority, Stable и Premium гарантированная суточная доля попаданий в кеш составляет 65 %, 75 % и 85 % соответственно. Если для запросов, подпадающих под условия гарантии, показатель окажется ниже целевого, Modelflare зачислит разницу на баланс. После расчёта сумма компенсации появится на панели использования.</p>
<p><b>Специальные тарифы</b> · Разовое пополнение на 20 долларов США открывает доступ к специальной группе GPT с ценовым коэффициентом 0,015×. Разовое пополнение на 50 долларов США открывает доступ к специальной группе Claude с коэффициентом 0,1×. Зарегистрируйтесь по <a href="https://folkbench.com/go/modelflare?source=readme_ru">этой специальной ссылке</a> и получите 0,25 доллара США на баланс.</p>
</td>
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

> Сравни через Folkbench группы GPT-6.3 Astra у Modelflare и FluxLane. Мне нужно 100 проверок кода, каждая на 100 000 входных и 20 000 выходных токенов. Какая группа стабильнее и сколько составит разница в цене?

**Пример ответа** · По [замерам за 21 декабря 2026 года](https://folkbench.com/data/v1/daily/2026-12-21.json) **стабильность у Modelflare выше на 14,10 процентного пункта**. У FluxLane выше доступность. По тарифам на тот день 100 проверок у Modelflare обошлись бы примерно **на 0,06 юаня дешевле**.

| Сервис и группа | Замеры | Доступность | Стабильность | Стоимость 100 проверок |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/ru/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-modelflare) · `openai-first-topup` | 157 | 98,09 % | 95,45 % | 15,94 CNY |
| [FluxLane](https://folkbench.com/ru/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100 % | 81,35 % | 16,00 CNY |

<details>
<summary>Посмотреть расчёт, места в рейтинге и результаты проверок</summary>

Обе группы [GPT-6.3 Astra](https://folkbench.com/ru/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-model) измеряли с 13:00 20 декабря до 13:00 21 декабря по UTC. Цены указаны в юанях за миллион токенов.

| Место | Сервис | Ввод | Вывод | Совпадения / сопоставимые ответы |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689/690 |
| 6 | FluxLane | 0,80 | 4,00 | Нет данных |

Для 100 проверок требуется 10 млн входных и 2 млн выходных токенов. Расчёт сделан по исходным тарифам без скидок за кеширование, повторных запросов и дополнительных сборов.

- Modelflare · `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane · `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

Проверка Modelflare прошла 21 декабря в 00:15 UTC. Для этой группы FluxLane в архиве нет сопоставимой проверки через прямое подключение.

Версия архива `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`

Передайте эти аргументы в `compare_relays`. Через 30 дней данные можно сверить с архивом по ссылке выше. Для свежего сравнения выберите дату с помощью `list_snapshots`.

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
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
