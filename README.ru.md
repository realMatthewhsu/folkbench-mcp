<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · Ежедневные отчёты, сравнение провайдеров и навыки агентов">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/ru/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Спонсоры](#sponsors) · [Попробовать без входа](#remote) · [Как это работает](#mcp) · [Живой пример](#comparison) · [Быстрый старт](#quickstart) · [10 инструментов MCP](#tools) · [Навыки агентов](#skills)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · **Русский** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**Дайте вашему ИИ-агенту программирования живые замеры, тарифы и проверки честности API-шлюзов.**

**[Попробовать без входа](#remote)** · `https://folkbench.com/mcp` · [Локальный клиент с личным ключом](#quickstart)

<a id="sponsors"></a>

## Спонсоры

Эти сервисы помогают финансировать ежедневные замеры и работу Folkbench. Описания и предложения предоставлены спонсорами (актуальные условия уточняйте на их сайтах; по ссылкам возможна комиссия). Спонсорские места полностью отделены от рейтингов по замерам и данных MCP.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_ru"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_ru"><b>Modelflare</b></a> — ИИ-шлюз под управлением Havenbyte LLC, компании, зарегистрированной в США. На одной платформе доступно более 200 моделей, включая GPT, Claude, Gemini, Grok и модели генерации изображений и видео; приветствуются партнёрства и запросы от компаний со всего мира. Modelflare также может выставлять счета.</p>
<p><b>Гарантия доли попаданий в кеш:</b> для отдельных групп OpenAI категорий Price Priority, Stable и Premium гарантирована суточная доля попаданий в кеш 65 %, 75 % или 85 % соответственно. Если подходящие запросы окажутся ниже цели, Modelflare автоматически зачислит разницу на панель использования после расчёта.</p>
<p><b>Специальные тарифы:</b> разовое пополнение на 20 долларов США открывает специальную группу GPT с коэффициентом 0,015×, а разовое пополнение на 50 долларов США — специальную группу Claude с коэффициентом 0,1×. Зарегистрируйтесь по <a href="https://folkbench.com/go/modelflare?source=readme_ru">этой специальной ссылке</a> и получите 0,25 доллара США на баланс.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_ru"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_ru"><b>FluxLane</b></a><br>API-шлюз для команд, работающих с GPT, Claude, Gemini, DeepSeek и GLM, с правилами маршрутизации, резервными каналами и отчётами об испытаниях моделей. Для компаний и вузов Китая доступны договоры, счета и безналичная оплата. Коэффициенты от 0,1, новым пользователям предлагается CN¥2 для пробы.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_ru"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_ru"><b>CheapAI</b></a> предлагает простой и недорогой доступ к большим языковым моделям через API. Баланс можно пополнить на сумму от 20 юаней одним из нескольких распространённых способов оплаты. Сервис подходит разработчикам, которые часто пишут код, запускают скрипты в пакетном режиме или работают с ограниченным бюджетом.</p>
<p><b>Динамический ценовой коэффициент</b> автоматически меняется в зависимости от доступных ресурсов пула аккаунтов в реальном времени. Для GPT он может снижаться до 0,06×. Цель такой настройки — сократить стоимость запросов и по возможности сохранить доступность сервиса.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_ru"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_ru"><b>Modelpure</b></a> предлагает разработчикам и компаниям по всему миру более 200 моделей на выбор. В каталоге 48 языковых моделей, включая GPT, Claude, Gemini и DeepSeek, 71 модель для работы с изображениями, включая gpt-image, nano-banana, wan и seedream, и 86 видеомоделей, включая seedance, kling, wan и MiniMax. Широкий ассортимент регулярно пополняется популярными новинками.</p>
<p><b>Экосистема агентов</b> · Среди способов подключения есть CLI для настройки агентов в один клик. Можно быстро подключить более 60 популярных агентов, включая WorkBuddy, Doubao Work, Qwen Work, Codex и Claude Code, и анализировать объём использования и расходы по каждому агенту отдельно. Используйте более совершенные модели в привычных инструментах.</p>
<p><b>Гарантия кеширования</b> · В отдельных группах GPT гарантирована суточная доля попаданий в кеш до 85 %. Если показатель ниже целевого, разница компенсируется автоматически.</p>
<p><b>Гарантия при пополнении</b> · В течение 24 часов можно запросить возврат без объяснения причин. Во время акции <a href="https://folkbench.com/go/modelpure?source=readme_ru">при регистрации начисляется 0,25 доллара США</a>. Если друг зарегистрируется по вашему приглашению, каждый из вас может получить бонус в размере 8 % от фактически уплаченной суммы.</p>
<p><b>Специальные тарифы</b> · Разовое пополнение от 20 долларов США открывает группу Claude с коэффициентом 0,085, а от 50 долларов США — группу GPT с коэффициентом 0,015. Бонус зависит от суммы пополнения и достигает 15 %. За пополнение в криптовалюте начисляют ещё 3 %, в сумме до 18 %.</p>
</td>
</tr>
</table>

Интересует спонсорство? Откройте [Регистрация сервиса](https://folkbench.com/ru/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-sponsors), чтобы узнать о расширенном тарифе и размещении в README (публикуется после проверки).

<a id="remote"></a>

## Попробовать без входа

Добавьте в клиент удалённый сервер MCP, выберите **Streamable HTTP** и вставьте адрес ниже. Устанавливать Node.js или вводить ключ не нужно.

```text
https://folkbench.com/mcp
```

> Найди в Folkbench данные о доступности и ценах GPT-6.3 Astra. Добавь ссылки на источники.

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · За один запрос возвращает группы из текущего рейтинга доступности, объёмы выборок, цены этих групп и источники. Укажите точную версию. Если название неоднозначно, вы получите только список вариантов.
- `get_station` · Поиск профиля по названию или идентификатору.
- `get_daily_digest` · Охват и основные модели в последнем открытом архиве.
- `search_content` · `{"kind":"brief","locale":"ru"}` · Показывает последние короткие новости. Для статей блога укажите в `kind` значение `blog`, для исследований — `research`.

Для всех четырёх инструментов действует общий лимит в один запрос за 60 минут с IPv4-адреса или из сети IPv6 `/64`. В ответе до трёх результатов. Подключение и получение списка инструментов бесплатны. Принятый запрос учитывается даже при ошибке. При превышении лимита подождите время, указанное в `Retry-After`.

[Локальный клиент с личным ключом →](#quickstart)

<a id="mcp"></a>

## Локальный клиент с личным ключом

Folkbench MCP — это лёгкий локальный **Model Context Protocol (MCP)-сервер** без сторонних зависимостей (**10 инструментов только для чтения**) и **3 готовых навыка Agent Skills**, подключающий **Claude Code, Codex, Cursor и VS Code** напрямую к ежедневным измерениям [Folkbench](https://folkbench.com/ru/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-home). Задайте вопрос в чате — агент сам сравнит 2–5 провайдеров за одно окно, посчитает реальную стоимость токенов, проверит прямые тесты и приложит точную версию архива и ссылку на источник.

Используйте локальный клиент stdio для просмотра истории, сравнений, фильтров и подробных проверок. Подтвердите адрес электронной почты и создайте бесплатный ключ. Лимит на аккаунт составляет 500 вызовов в день.

```mermaid
flowchart LR
    A["ИИ-агент программирования<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp (локально)<br/>stdio · JSON-RPC · 0 зависимостей"]
    C["Folkbench MCP API<br/>folkbench.com/api/mcp"]
    D["10 Инструментов Чтения<br/>Сводка · Рейтинги · Сравнение · Цены · Проверки · Поиск"]

    A -- "локальный stdio (только имя и аргументы)" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "ответы с датой архива, версией и ссылкой" --> A
```

- **Без сторонних зависимостей:** Запускает `src/server.ts` прямо в Node.js 22.18+ / 24 LTS — без `npm install` и без сборки.
- **Строго только чтение:** Читает лишь опубликованные архивы Folkbench — **не проксирует инференс, не переключает ваши маршруты и не запускает новые тесты**.
- **Изоляция ключей:** Нужен только ключ Folkbench MCP; API-ключи ваших провайдеров моделей остаются в локальном клиенте.

<a id="comparison"></a>

## Живой пример: один запрос, проверенное сравнение и расчёт цены

> Сравни через Folkbench группы GPT-6.3 Astra у Modelflare и FluxLane. Мне нужно 100 проверок кода, каждая на 100 000 входных и 20 000 выходных токенов. Какая группа стабильнее и сколько составит разница в цене?

Агент автоматически берёт одно и то же окно замеров и выполняет расчёт:

**Пример ответа** · По [замерам за 21 декабря 2026 года](https://folkbench.com/data/v1/daily/2026-12-21.json) **стабильность у Modelflare выше на 14,10 процентного пункта**, тогда как у FluxLane выше доступность. По тарифам на тот день 100 проверок у Modelflare обошлись бы примерно **на 0,06 юаня дешевле**.

| Сервис и группа | Замеры | Доступность | Стабильность | Стоимость 100 проверок |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/ru/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-modelflare) · `openai-first-topup` | 157 | 98,09 % | 95,45 % | 15,94 CNY |
| [FluxLane](https://folkbench.com/ru/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100 % | 81,35 % | 16,00 CNY |

<details>
<summary>Посмотреть аргументы вызова, расчёт, места в рейтинге и проверки</summary>

Обе группы [GPT-6.3 Astra](https://folkbench.com/ru/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-example-model) измерялись в одном 24-часовом окне: с 13:00 20 декабря до 13:00 21 декабря UTC. Тарифы в юанях за миллион токенов:

| Место | Сервис | Ввод | Вывод | Совпадения / сопоставимые ответы |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689/690 |
| 6 | FluxLane | 0,80 | 4,00 | Нет данных |

100 проверок требуют 10 млн входных и 2 млн выходных токенов, расчёт по исходным неокруглённым тарифам (без скидок за кеш, повторов и допсборов):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

Прямая проверка Modelflare прошла 21 декабря в 00:15 UTC; для этой группы FluxLane в архиве нет сопоставимой прямой проверки.

- Версия архива: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Воспроизводимые аргументы `compare_relays` (через 30 дней сверьтесь по ссылке на архив выше; для свежих дат вызовите `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

## Подключение за 60 секунд

**[Скачать ZIP](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Создать бесплатный ключ](https://folkbench.com/ru/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-keys#keys)**　|　Клиенты: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. Получите код и ключ MCP (без `npm install`)

Требуется **Node.js 22.18+ или 24 LTS**. Клонируйте репозиторий (или скачайте и распакуйте ZIP):

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

Затем [зарегистрируйтесь на Folkbench](https://folkbench.com/register?lang=ru&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-register), подтвердите почту, создайте ключ в разделе **Личный кабинет → Ключи доступа** (показывается один раз) и сохраните его в переменной окружения `FOLKBENCH_MCP_KEY`, доступной вашему клиенту.

### 2. Подключите клиент

Замените пример пути абсолютным путём к `folkbench-mcp/src/server.ts` (для Cursor и VS Code используйте ссылки на инструкции выше):

**Claude Code** (`.mcp.json`)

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

**Codex** (`~/.codex/config.toml`)

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. Перезапустите и проверьте

Перезапустите клиент, откройте новый чат и спросите:

> «Какие модели Claude есть в последнем отчёте Folkbench? Сколько поставщиков проверено для каждой? Укажи дату архива и источник.»

<a id="tools"></a>

## 10 встроенных MCP-инструментов только для чтения

После подключения клиент автоматически обнаружит все 10 инструментов и будет вызывать их по мере необходимости:

| Категория | Инструмент | Что получает агент |
| :--- | :--- | :--- |
| **Сводка и архивы** | `get_daily_digest` | Свежий или датированный отчёт: охват моделей, новые сервисы и статьи (до 5 измеренных маршрутов при передаче `model_id`). |
| | `list_snapshots` | Даты и версии опубликованных архивов за последние 30 календарных дней по пекинскому времени. |
| **Модели и провайдеры** | `search_models` | Находит точные идентификаторы по названию и псевдонимам, различая версии. |
| | `find_relays` | Отбирает группы по доступности, времени до первого токена, уровню безопасности или бюджету. Оценивает стоимость по числу входных и выходных токенов. |
| **Рейтинги и сравнение** | `get_model_rankings` | Измеренные группы модели: число замеров, доступность, стабильность, задержка и оценка стоимости сессии. |
| | `compare_relays` | Сравнение от 2 до 5 поставщиков одной точной модели с сохранением исходных позиций в рейтинге. |
| **Сервисы и тарифы** | `get_station` | Поиск сервиса по имени или slug: модели, группы, уровень защиты данных и условия возврата. |
| | `get_prices` | Официальные ориентиры рядом с тарифами групп, включая единицы измерения, валюту и дату. |
| **Проверки и исследования** | `get_integrity` | Датированные прямые проверки для конкретной станции, модели, протокола и группы. |
| | `search_content` | С параметром `kind` на странице будет до трёх результатов с заголовком, кратким описанием, датой и ссылкой на оригинал. Укажите язык в `locale`, а ключевое слово в `query`. Без `kind` поиск идёт по блогу и исследованиям. |

<a id="skills"></a>

## 3 готовых навыка Agent Skills

Помимо MCP-инструментов, в репозитории есть 3 навыка по спецификации Agent Skills — они учат агента сопоставлять даты, разделять валюты и аккуратно указывать источники.

**Установка одной командой:**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

Или скопируйте нужные папки навыков (включая `SKILL.md`) в каталог клиента: [Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Навык | Для чего подходит | Пример запроса |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | Сравнение двух последних сводок и поиск изменений доступности | «Сравни два последних ежедневных отчёта — у каких групп заметно изменилась доступность?» |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | Расчёт баланса цены и стабильности под ваш суточный объём токенов | «Сравни эти две группы при 1 млн входных и 200 тыс. выходных токенов в день.» |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | Поиск публикаций блога, исследований и новостей со ссылками на источники | «Кратко перескажи по-русски три последние новости Folkbench. Укажи даты и ссылки на оригиналы». |

## Веб-версия Folkbench и лимиты

Удобнее смотреть в браузере или нужно проверить своё текущее подключение?

[Рейтинг](https://folkbench.com/ru/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-rankings) · [Сравнение](https://folkbench.com/ru/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-compare) · [Проверки моделей](https://folkbench.com/ru/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-arena) · [Быстрый тест](https://folkbench.com/ru/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-quick-test) · [Исследования](https://folkbench.com/ru/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-research)

<details>
<summary>Каталог, результаты замеров и методика</summary>

- Найдите нужную модель в [каталоге](https://folkbench.com/ru/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-stations) и [сравните поставщиков](https://folkbench.com/ru/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-compare).
- Для долгих задач проверьте [стабильность](https://folkbench.com/ru/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-stability), [задержку](https://folkbench.com/ru/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-latency) и [стоимость сессии](https://folkbench.com/ru/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-cost).
- Подробнее о проверках рассказывают [методика](https://folkbench.com/ru/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-methods), [блог](https://folkbench.com/ru/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-blog) и [исследования](https://folkbench.com/ru/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-research).

[Быстрая проверка](https://folkbench.com/ru/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-quick-test) тестирует собственное подключение: гостям доступны 2 проверки в день, после [регистрации и входа](https://folkbench.com/register?lang=ru&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ru-register) — 5. Лимит MCP учитывается отдельно.

</details>

<details>
<summary>Обновления, правила цитирования и бесплатные лимиты</summary>

- **Обновление архивов:** Telegram публикует сводки по разным моделям в 10:00 и 18:00 по пекинскому времени. MCP читает [ежедневный архив](https://folkbench.com/data/v1/daily.json) по запросу. Публикация начинается в 20:30 по Пекину (если изменений нет или произошёл сбой, остаётся предыдущий выпуск — сверяйтесь со [списком дат](https://folkbench.com/data/v1/history.json)).
- **Правила сравнения:** в измеренные таблицы попадают опубликованные маршруты с измеренной доступностью и минимум 3 наблюдениями; цены могут присутствовать и без замеров. На порядок публикации могут влиять коммерческие и редакционные условия. При цитировании указывайте Folkbench, дату, версию и ссылку на источник.
- **Бесплатные лимиты:** первая версия бесплатна. До **3 активных ключей** на подтверждённый аккаунт с общими лимитами **30 вызовов/мин, 500 вызовов/сутки и 3 одновременно** (сброс в полночь по Пекину). Подключение и список инструментов квоту не расходуют; принятые вызовы учитываются даже при сбое. Журнал хранится 30 дней без аргументов и ответов.

</details>

### Сообщество и лицензия

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · Код и навыки распространяются по [Apache-2.0](LICENSE), открытые данные — по [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Названия, логотипы, фирменная графика Folkbench и сторонние материалы исключены.

<p align="center"><b><a href="https://folkbench.com/ru/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=ru-footer">folkbench.com ↗</a></b></p>
