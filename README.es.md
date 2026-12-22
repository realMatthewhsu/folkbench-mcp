<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Informes diarios, comparación de proveedores y habilidades para agentes">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/es/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Ranking de API de IA](https://folkbench.com/es/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-rankings) · [Verificación de modelos](https://folkbench.com/es/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-arena) · [Crear cuenta](https://folkbench.com/register?lang=es&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-register) · [Conectar MCP](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md) · **Español** · [Русский](README.ru.md)

</div>

# Servidor MCP de Folkbench

Este servidor local usa Model Context Protocol (MCP) mediante stdio. Sus ocho herramientas de solo lectura consultan los datos publicados por [Folkbench](https://folkbench.com/es/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-home). El servidor no reenvía solicitudes a los modelos ni ejecuta pruebas nuevas.

Configura el servidor en [Claude Code](docs/clients.md#claude-code), [Codex](docs/clients.md#codex), [Cursor](docs/clients.md#cursor) o [VS Code](docs/clients.md#vs-code).

> Busca el último informe de Folkbench sobre GPT-6.3 Astra. Muestra disponibilidad, estabilidad y muestras en una tabla. Indica qué precios faltan y enlaza la fuente.

Regístrate, verifica tu correo y crea una clave en el [panel personal](https://folkbench.com/es/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-keys#keys). Puedes consultar los rankings públicos sin iniciar sesión.

<a id="quickstart"></a>

## Configuración de MCP en Claude Code, Codex, Cursor y VS Code

1. [Regístrate en Folkbench](https://folkbench.com/register?lang=es&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-register) y verifica tu correo. En **Panel personal → Claves de acceso**, crea una clave y guárdala de inmediato. Solo se muestra una vez.
2. Descarga y descomprime el repositorio. Usa Node.js 22.18+ o 24 LTS. Guarda la clave en la variable de entorno `FOLKBENCH_MCP_KEY` que recibe tu cliente.
3. Sustituye la ruta del ejemplo por la ruta absoluta del archivo y reinicia el cliente. No necesitas la clave del proveedor de IA. Mantén las credenciales fuera de chats y repositorios.

[Codex · Claude Code · Cursor · VS Code](docs/clients.md#setup)

Para Codex, agrega esta entrada a `~/.codex/config.toml`.

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

## Herramientas de solo lectura

| Herramienta | Consulta |
| --- | --- |
| `get_daily_digest` | Cobertura, nuevas incorporaciones y artículos. Incluye hasta cinco servicios medidos si especificas un modelo. |
| `get_station` | Modelos, grupos, seguridad de datos y condiciones de reembolso. |
| `get_model_rankings` | Disponibilidad, estabilidad, latencia y costo estimado por sesión. |
| `compare_relays` | Entre dos y cinco proveedores para un mismo modelo. |
| `get_integrity` | Coincidencias, muestras y fecha de las pruebas del mismo grupo, modelo y protocolo directo. |
| `get_prices` | Precios oficiales de referencia y tarifas por grupo, con moneda y unidad. |
| `list_snapshots` | Fechas con archivos disponibles en los últimos 30 días. |
| `search_content` | Artículos y estudios por idioma y palabra clave. |

Para usar las habilidades de [informes diarios](skills/folkbench-daily/SKILL.md), [comparación](skills/folkbench-compare/SKILL.md) e [investigación](skills/folkbench-research/SKILL.md), coloca cada carpeta completa en el directorio correspondiente.

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

## Precios, latencia y estabilidad de las API de IA

Compara proveedores de API de Claude, GPT y Gemini. Elige un modelo y consulta la disponibilidad, la estabilidad, la latencia, el número de muestras y las tarifas de cada grupo.

**Dos rutas tienen un 100 % de disponibilidad. ¿Cuál conviene para una tarde de programación?** En [este informe de GPT](#comparison), la diferencia de costo estimado fue de apenas 0,032 CNY y la de estabilidad fue de 6,01 puntos porcentuales.

- Encuentra el modelo que usas en el [directorio](https://folkbench.com/es/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-stations) y [compara proveedores](https://folkbench.com/es/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-compare).
- Para tareas largas, revisa la [estabilidad](https://folkbench.com/es/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-stability), la [latencia](https://folkbench.com/es/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-latency) y el [costo por sesión](https://folkbench.com/es/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-cost).
- Consulta la [metodología](https://folkbench.com/es/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-methods), el [blog](https://folkbench.com/es/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-blog) y los [estudios](https://folkbench.com/es/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-research).

Con la [prueba rápida](https://folkbench.com/es/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-quick-test) puedes evaluar tu propia conexión. Los visitantes tienen dos pruebas al día. Al [registrarte e iniciar sesión](https://folkbench.com/register?lang=es&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-register) tienes cinco. El límite de MCP se cuenta por separado.

<a id="comparison"></a>

## Precios y estabilidad de la API de GPT en un informe diario

El [archivo del 21 de diciembre de 2026](https://folkbench.com/data/v1/daily/2026-12-21.json) contiene mediciones de ocho proveedores para [GPT-6.3 Astra](https://folkbench.com/es/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-example-model). Estos dos conservan el puesto y el nombre de grupo originales.

| Proveedor y grupo | Disponibilidad | Muestras | Estabilidad | Coincidencias | Entrada / salida |
| :--- | ---: | ---: | ---: | ---: | ---: |
| #2 [AiCode](https://folkbench.com/es/services/aicode?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-example-aicode) · `018 OpenAI 不降智` | 100 % | 48 | 84,81 % | 19/30 | 1,44 / 7,20 |
| #3 [Khala](https://folkbench.com/es/services/khala?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-example-khala) · `GPT 高速稳定组` | 100 % | 47 | 90,82 % | 19/30 | 1,60 / 8,00 |

Precios en CNY por millón de tokens. Con 100 000 tokens de entrada y 20 000 de salida, AiCode costaría **0,288 CNY** y Khala **0,320 CNY**, sin descuentos de caché, reintentos ni cargos adicionales.

La diferencia sería de 0,032 CNY. Khala registró 6,01 puntos porcentuales más de estabilidad. Las ventanas de medición tenían 30 minutos de diferencia. Si una interrupción te obliga a reiniciar el trabajo, prueba la misma tarea en ambos grupos. Acertar 19 de 30 respuestas comparables no basta para probar que se sustituyó un modelo.

Versión del archivo `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`

Argumentos para `compare_relays`. Después de 30 días puedes revisar el archivo en el enlace anterior.

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["aicode","khala"]}
```

## Actualización y límites

Telegram rota los modelos a las 10:00 y 18:00, hora de Pekín. MCP consulta el [archivo diario](https://folkbench.com/data/v1/daily.json) bajo demanda. La publicación se intenta a las 20:30. Si falla o los datos no cambian, se conserva la versión anterior. Consulta el [historial de fechas](https://folkbench.com/data/v1/history.json).

Solo se comparan resultados publicados con una medida de disponibilidad y al menos tres muestras. El orden puede reflejar acuerdos comerciales y ajustes editoriales. Algunos precios carecen de mediciones. Al citar los datos, incluye Folkbench, fecha, versión y enlace al archivo.

La primera versión es gratuita. Las tres claves activas por cuenta comparten 30 llamadas por minuto, 500 por día y tres simultáneas. El cupo diario se restablece a medianoche en Pekín. La conexión y la lista de herramientas no consumen cuota. Las llamadas aceptadas cuentan aunque fallen. El historial de 30 días excluye argumentos y respuestas.

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · Código y habilidades bajo [Apache-2.0](LICENSE). Datos públicos bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se excluyen nombres, logotipos, imágenes de marca y materiales de terceros.

<p align="center"><b><a href="https://folkbench.com/es/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=es-footer">folkbench.com ↗</a></b></p>
