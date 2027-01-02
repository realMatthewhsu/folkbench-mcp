<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · Informes diarios, comparación de proveedores y habilidades para agentes">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/es/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Patrocinadores](#sponsors) · [Probar sin iniciar sesión](#remote) · [Cómo funciona](#mcp) · [Ejemplo](#comparison) · [Inicio rápido](#quickstart) · [10 herramientas](#tools) · [Agent Skills](#skills)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · **Español** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**Conecta a tu agente de código con mediciones reales, precios y pruebas de integridad de APIs de IA.**

**[Probar sin iniciar sesión](#remote)** · `https://folkbench.com/mcp` · [Cliente local con clave personal](#quickstart)

<a id="sponsors"></a>

## Patrocinadores

Estos proveedores apoyan las mediciones diarias y la operación de Folkbench. Las descripciones y promociones provienen de cada patrocinador (revisa sus condiciones vigentes en su web; los enlaces pueden generar comisiones). Los espacios patrocinados están completamente separados de los rankings medidos y de los datos de MCP.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_es"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_es"><b>Modelflare</b></a> es una pasarela de IA operada por Havenbyte LLC (empresa registrada en EE. UU.), con más de 200 modelos en una sola plataforma —incluidos GPT, Claude, Gemini, Grok y generación de imagen y video— abierta a alianzas comerciales y empresas de todo el mundo. Modelflare también puede emitir facturas.</p>
<p><b>Garantía de caché</b>: algunos grupos de OpenAI (Price Priority, Stable y Premium) garantizan tasas diarias de acierto de caché del 65 %, 75 % y 85 % respectivamente. Si las solicitudes elegibles quedan por debajo, Modelflare abona automáticamente la diferencia en tu panel de uso tras la liquidación.</p>
<p><b>Tarifas especiales</b>: una recarga única de US$20 desbloquea el grupo especial de GPT (0,015×) y una de US$50 el de Claude (0,1×). Al registrarte desde <a href="https://folkbench.com/go/modelflare?source=readme_es">este enlace exclusivo</a> recibes US$0,25 de crédito.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_es"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_es"><b>FluxLane</b></a><br>Pasarela de API para desarrolladores y equipos que usan GPT, Claude, Gemini, DeepSeek y GLM, con enrutamiento por políticas, respaldo multirruta e informes de evaluación. Empresas y universidades en China pueden solicitar contratos, facturas y transferencias bancarias. Tarifas desde 0,1× y CN¥2 de prueba para nuevos usuarios.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_es"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_es"><b>CheapAI</b></a> ofrece acceso económico y sencillo a grandes modelos de lenguaje a través de una API. Acepta recargas desde 20 CNY y varios medios de pago habituales. Es una opción para quienes programan con frecuencia, ejecutan scripts por lotes o tienen un presupuesto ajustado.</p>
<p>El <b>multiplicador dinámico</b> se ajusta automáticamente según la capacidad disponible en tiempo real en el conjunto de cuentas. Para GPT puede bajar hasta 0,06× con el objetivo de reducir el costo por solicitud y mantener la disponibilidad del servicio.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_es"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_es"><b>Modelpure</b></a> ofrece a desarrolladores y empresas de todo el mundo más de 200 modelos, entre ellos 48 de lenguaje como GPT, Claude, Gemini y DeepSeek, 71 de imagen como gpt-image, nano-banana, wan y seedream y 86 de video como seedance, kling, wan y MiniMax. El amplio catálogo se actualiza continuamente con modelos populares.</p>
<p><b>Ecosistema de agentes</b> · Hay varias formas de conexión, incluida una CLI para integrar agentes con un clic. Conecta rápidamente más de 60 agentes populares como WorkBuddy, Doubao Work, Qwen Work, Codex y Claude Code, y analiza el consumo y los costos de cada uno por separado. Usa mejores modelos en las herramientas que ya conoces.</p>
<p><b>Garantía de caché</b> · Algunos grupos de GPT garantizan una tasa diaria de aciertos de caché de hasta el 85 % y compensan automáticamente la diferencia si no se alcanza la meta.</p>
<p><b>Garantía de recarga</b> · Puedes solicitar un reembolso en un plazo de 24 horas sin indicar el motivo. Por tiempo limitado, <a href="https://folkbench.com/go/modelpure?source=readme_es">regístrate y recibe US$0,25 de crédito</a>. Si invitas a un amigo a registrarse, cada uno puede recibir un bono del 8 % del monto efectivamente pagado.</p>
<p><b>Ofertas de modelos</b> · Una sola recarga de al menos US$20 desbloquea el grupo Claude con multiplicador de 0,085× y una de al menos US$50 desbloquea el grupo GPT con multiplicador de 0,015×. Los bonos por nivel de recarga llegan al 15 %. Con criptomonedas se suma un 3 % adicional, hasta un 18 % en total.</p>
</td>
</tr>
</table>

¿Quieres patrocinar un espacio en el README? Revisa el plan avanzado en [Registra tu servicio](https://folkbench.com/es/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-sponsors) (se publica tras revisión).

<a id="remote"></a>

## Probar sin iniciar sesión

Agrega un servidor MCP remoto en tu cliente, elige **Streamable HTTP** y pega la URL de abajo. No necesitas instalar Node.js ni ingresar una clave.

```text
https://folkbench.com/mcp
```

> Consulta en Folkbench la disponibilidad medida y los precios de GPT-6.3 Astra. Incluye enlaces a las fuentes.

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · Obtén los grupos medidos de la clasificación actual de disponibilidad, las muestras, sus precios y las fuentes en una consulta. Indica la versión. Si el nombre es ambiguo, solo verás candidatos.
- `get_station` · Busca un proveedor por nombre o identificador.
- `get_daily_digest` · Consulta la cobertura y los modelos destacados del último archivo público.
- `search_content` · `{"kind":"brief","locale":"es"}` · Consulta las últimas noticias breves. En `kind`, usa `blog` para artículos o `research` para estudios.

Las cuatro herramientas comparten una consulta cada 60 minutos por dirección IPv4 o red IPv6 `/64`, con hasta tres resultados. La conexión y la detección de herramientas no consumen cuota. Las consultas aceptadas cuentan aunque fallen. Si alcanzas el límite, espera el tiempo indicado en `Retry-After`.

[Cliente local con clave personal →](#quickstart)

<a id="mcp"></a>

## Cliente local con clave personal

Folkbench MCP es un **servidor Model Context Protocol (MCP)** local, ligero y sin dependencias externas (**10 herramientas de solo lectura**) acompañado de **3 Agent Skills** listos para usar. Conecta **Claude Code, Codex, Cursor y VS Code** directamente a las mediciones diarias de [Folkbench](https://folkbench.com/es/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-home) para comparar de 2 a 5 proveedores, calcular costos reales por token y citar la fuente y versión del archivo sin salir del chat.

Para consultar el historial, comparar, filtrar o ver pruebas detalladas, usa el cliente stdio local. Verifica tu correo y crea una clave gratis con 500 consultas diarias por cuenta.

```mermaid
flowchart LR
    A["Agente de código<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp (local)<br/>stdio · JSON-RPC · sin dependencias"]
    C["Folkbench MCP API<br/>folkbench.com/api/mcp"]
    D["10 herramientas de solo lectura<br/>Informe · Rankings · Comparar · Precios · Sondas · Estudios"]

    A -- "stdio local (solo herramienta y argumentos)" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "resultados citados con fecha y versión" --> A
```

- **Cero dependencias externas**: ejecuta `src/server.ts` directo con Node.js 22.18+ / 24 LTS, sin `npm install` ni compilación.
- **Estrictamente de solo lectura**: solo consulta archivos publicados; **no reenvía inferencias, no cambia rutas ni dispara pruebas nuevas**.
- **Claves aisladas**: solo requiere tu clave de Folkbench MCP; tus API keys de modelos permanecen en tu cliente local.

<a id="comparison"></a>

## Ejemplo real: una pregunta, comparativa y cálculo verificados

> Usa Folkbench para comparar GPT-6.3 Astra en Modelflare y FluxLane. Voy a correr 100 revisiones de código de unos 100 000 tokens de entrada y 20 000 de salida cada una. ¿Cuál estuvo más estable y cuánto varía el total?

Tu agente consulta la misma ventana de medición y hace las cuentas automáticamente:

**Ejemplo de respuesta**: según las [mediciones del 21 de diciembre de 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **Modelflare superó a FluxLane en estabilidad por 14,10 puntos porcentuales**, mientras FluxLane tuvo mayor disponibilidad. Con las tarifas de ese día, las 100 revisiones salen unos **0,06 CNY más baratas** en Modelflare.

| Proveedor y grupo | Muestras | Disponibilidad | Estabilidad | Costo (100 revisiones) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/es/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-example-modelflare) · `openai-first-topup` | 157 | 98,09 % | 95,45 % | 15,94 CNY |
| [FluxLane](https://folkbench.com/es/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100 % | 81,35 % | 16,00 CNY |

<details>
<summary>Ver argumentos, cálculo, puestos originales y sondas</summary>

Ambos grupos de [GPT-6.3 Astra](https://folkbench.com/es/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-example-model) comparten la misma ventana de 24 h: del 20 de diciembre a las 13:00 al 21 de diciembre a las 13:00 UTC. Tarifas en CNY por millón de tokens:

| Puesto | Proveedor | Entrada | Salida | Coincidencias / comparables |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689 / 690 |
| 6 | FluxLane | 0,80 | 4,00 | Sin datos |

Las 100 revisiones suman 10 millones de tokens de entrada y 2 millones de salida, calculados con tarifas sin redondear (sin descuentos de caché, reintentos ni cargos extra):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

La sonda directa de Modelflare se ejecutó el 21 de diciembre a las 00:15 UTC; el archivo no contiene una sonda directa comparable para este grupo de FluxLane.

- Versión del archivo: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Parámetros de `compare_relays` (pasados 30 días, verifica con el JSON enlazado arriba; para fechas recientes usa `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

## Inicio rápido (60 segundos)

**[Descargar ZIP](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Crear clave gratis](https://folkbench.com/es/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-keys#keys)**　|　Plantillas por cliente: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. Obtén el código y tu clave MCP (sin `npm install`)

Necesitas **Node.js 22.18+ o 24 LTS**. Clona el repo (o descomprime el ZIP):

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

Luego [regístrate en Folkbench](https://folkbench.com/register?lang=es&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-register), verifica tu correo, crea una clave en **Panel personal → Claves de acceso** (se muestra una sola vez) y expórtala como `FOLKBENCH_MCP_KEY`.

### 2. Conecta tu cliente

Sustituye la ruta por tu ruta absoluta a `folkbench-mcp/src/server.ts` (Cursor y VS Code en `docs/clients.md`):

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

### 3. Reinicia y pruébalo

Reinicia el cliente, abre un chat nuevo y pregunta:

> «Revisa el último informe diario de Folkbench: ¿qué modelos Claude tienen mediciones reales, cuántos proveedores hay por modelo, y cuál es la fecha y la fuente?»

<a id="tools"></a>

## 10 herramientas MCP de solo lectura

| Categoría | Herramienta | Qué aporta a tu agente |
| :--- | :--- | :--- |
| **Informe y archivos** | `get_daily_digest` | Informe diario más reciente o por fecha: cobertura, altas nuevas y artículos (hasta 5 medidos con `model_id`). |
| | `list_snapshots` | Fechas y versiones publicadas en los últimos 30 días naturales (hora de Pekín). |
| **Modelos y proveedores** | `search_models` | Identifica los modelos por nombre o alias y muestra cada versión por separado. |
| | `find_relays` | Filtra grupos medidos por disponibilidad, tiempo hasta el primer token, seguridad o presupuesto. Estima el costo con las cantidades de tokens de entrada y salida. |
| **Rankings y comparar** | `get_model_rankings` | Grupos medidos de un modelo: muestras, disponibilidad, estabilidad, latencia y costo por sesión. |
| | `compare_relays` | Compara de 2 a 5 proveedores para un mismo modelo conservando su puesto original. |
| **Proveedores y precios** | `get_station` | Modelos, grupos, nivel de seguridad de datos y condiciones de reembolso de un proveedor. |
| | `get_prices` | Precios oficiales de referencia y tarifas por grupo con moneda, unidad y fecha. |
| **Sondas y estudios** | `get_integrity` | Coincidencias, muestras y fecha de las sondas directas de un grupo, modelo y protocolo. |
| | `search_content` | Elige un `kind` para ver hasta tres resultados por página con título, resumen, fecha y enlace original. Indica el idioma con `locale` y la palabra clave con `query`. Sin `kind`, se buscan artículos del blog y estudios juntos. |

<a id="skills"></a>

## 3 Agent Skills listos para usar

Además de las herramientas MCP, el repo incluye 3 skills de flujo de trabajo para alinear fechas, separar monedas y citar fuentes sin errores.

**Instalación en un comando:**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

O copia cada carpeta completa (`SKILL.md` incluido) en tu cliente: [Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Skill | Uso principal | Ejemplo |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | Compara los dos últimos informes diarios para detectar cambios de disponibilidad | «Compara los dos últimos informes diarios: ¿qué grupos cambiaron más?» |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | Estima la diferencia de costo y estabilidad según tu volumen diario de tokens | «Con 1M de entrada y 200k de salida al día, ¿cuánto varían estos dos grupos?» |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | Buscar y citar artículos, estudios o noticias breves | «Resume en español las tres noticias breves más recientes de Folkbench con fecha y enlace original». |

## Folkbench en la web y límites

[Ranking](https://folkbench.com/es/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-rankings) · [Comparar proveedores](https://folkbench.com/es/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-compare) · [Verificación de modelos](https://folkbench.com/es/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-arena) · [Prueba rápida](https://folkbench.com/es/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-quick-test) · [Estudios](https://folkbench.com/es/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-research)

<details>
<summary>Accesos directos en la web: directorio, rankings y metodología</summary>

- Busca quién ofrece tu modelo en el [directorio](https://folkbench.com/es/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-stations) y [compara proveedores](https://folkbench.com/es/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-compare).
- Para tareas largas o control de gasto, revisa [estabilidad](https://folkbench.com/es/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-stability), [latencia](https://folkbench.com/es/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-latency) y [costo por sesión](https://folkbench.com/es/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-cost).
- Consulta los experimentos completos en [metodología](https://folkbench.com/es/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-methods), [blog](https://folkbench.com/es/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-blog) y [estudios](https://folkbench.com/es/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-research).

Lanza una [prueba rápida](https://folkbench.com/es/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-quick-test) para evaluar tu propia ruta: 2 pruebas diarias sin registro, o 5 tras [registrarte e iniciar sesión](https://folkbench.com/register?lang=es&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-register) (cupo separado de MCP).

</details>

<details>
<summary>Actualizaciones, criterio de comparación y límites gratuitos</summary>

- **Archivo diario vs. Telegram**: Telegram rota modelos a las 10:00 y 18:00 (hora de Pekín), mientras MCP consulta el [archivo diario](https://folkbench.com/data/v1/daily.json) bajo demanda para el modelo que elijas. La publicación se ejecuta a las 20:30 y conserva la versión anterior si no hay cambios o si falla (ver [historial de fechas](https://folkbench.com/data/v1/history.json)).
- **Criterios y citas**: las comparativas medidas solo incluyen rutas publicadas con disponibilidad medida y al menos 3 muestras (las tarifas sin medición salen aparte al consultar precios). El orden del ranking puede incluir posiciones comerciales o editoriales; al citar, indica Folkbench, fecha, versión y enlace fuente.
- **Uso gratuito y cuotas**: la primera versión es gratuita (independiente de las pruebas web). Cada cuenta verificada dispone de hasta **3 claves activas** que comparten **30 llamadas/min, 500/día y 3 simultáneas** (reinicio a medianoche, hora de Pekín). El handshake y el listado de herramientas no consumen cupo; las llamadas aceptadas cuentan aunque fallen. El panel guarda 30 días de metadatos sin almacenar parámetros ni respuestas.

</details>

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · Código y skills bajo [Apache-2.0](LICENSE); datos públicos bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (excluye nombre, logotipos, recursos de marca y materiales de terceros).

<p align="center"><b><a href="https://folkbench.com/es/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=es-footer">folkbench.com ↗</a></b></p>
