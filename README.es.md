<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Informes diarios, comparación de proveedores y habilidades para agentes">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/es/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Patrocinadores](#sponsors) · [Folkbench MCP](#mcp) · [Inicio rápido](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · **Español** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench · Mediciones reales y precios de APIs de IA

Al usar intermediarios de API para Claude, GPT o Gemini, el mismo modelo puede rendir de forma muy distinta según el proveedor o el grupo de tarifas: la velocidad, la estabilidad en sesiones largas y el gasto real cambian bastante. [Folkbench](https://folkbench.com/es/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-home) mide a diario disponibilidad, latencia, precios y consistencia de modelos. Puedes revisar los rankings en la web, probar tu propia ruta o conectar [Folkbench MCP](#mcp) para comparar opciones y calcular costos directo desde tu asistente de código.

[Ranking](https://folkbench.com/es/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-rankings) · [Comparar proveedores](https://folkbench.com/es/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-compare) · [Verificación de modelos](https://folkbench.com/es/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-arena) · [Prueba rápida](https://folkbench.com/es/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-quick-test) · [Estudios](https://folkbench.com/es/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-research)

<details>
<summary>Accesos directos: directorio, rankings y metodología</summary>

- Busca quién ofrece tu modelo en el [directorio](https://folkbench.com/es/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-stations) y [compara proveedores](https://folkbench.com/es/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-compare).
- Para tareas largas o control de gasto, revisa [estabilidad](https://folkbench.com/es/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-stability), [latencia](https://folkbench.com/es/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-latency) y [costo por sesión](https://folkbench.com/es/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-cost).
- Consulta los experimentos completos en [metodología](https://folkbench.com/es/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-methods), [blog](https://folkbench.com/es/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-blog) y [estudios](https://folkbench.com/es/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-research).

¿Quieres revisar una ruta que ya usas? Lanza una [prueba rápida](https://folkbench.com/es/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-quick-test) en la web: 2 pruebas diarias sin registro, o 5 al día tras [registrarte e iniciar sesión](https://folkbench.com/register?lang=es&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-register) (con cupo independiente al de MCP).

</details>

<a id="sponsors"></a>

## Patrocinadores

Estos proveedores apoyan las mediciones diarias y la operación de Folkbench. Las descripciones y promociones provienen de cada patrocinador (revisa sus condiciones vigentes en su web; los enlaces pueden generar comisiones). Los espacios patrocinados están completamente separados de los rankings medidos.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_es"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_es"><b>Modelflare</b></a> es una pasarela de IA operada por Havenbyte LLC (empresa registrada en EE. UU.), con más de 80 modelos en una sola plataforma —incluidos GPT, Claude, Gemini, Grok y generación de imagen y video— abierta a alianzas comerciales y empresas de todo el mundo.</p>
<p><b>Garantía de caché</b>: algunos grupos de OpenAI (Price Priority, Stable y Premium) garantizan tasas diarias de acierto de caché del 65 %, 75 % y 85 % respectivamente. Si las solicitudes elegibles quedan por debajo, Modelflare abona automáticamente la diferencia en tu panel de uso tras la liquidación.</p>
<p><b>Tarifas especiales</b>: una recarga única de US$20 desbloquea el grupo especial de GPT (0,015×) y una de US$50 el de Claude (0,1×). Al registrarte desde <a href="https://folkbench.com/go/modelflare?source=readme_es">este enlace exclusivo</a> recibes US$0,25 de crédito.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_es"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_es"><b>FluxLane</b></a><br>Pasarela de API para desarrolladores y equipos que usan GPT, Claude, Gemini, DeepSeek y GLM, con enrutamiento por políticas, respaldo multirruta e informes de evaluación. Empresas y universidades en China pueden solicitar contratos, facturas y transferencias bancarias. Tarifas desde 0,1× y US$2 de prueba para nuevos usuarios.</td>
</tr>
</table>

¿Quieres patrocinar un espacio en el README? Revisa el plan avanzado en [Registra tu servicio](https://folkbench.com/es/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-sponsors) (se publica tras revisión).

<a id="mcp"></a>

## Folkbench MCP

Conecta Folkbench a **Claude Code, Codex, Cursor o VS Code** para consultar mediciones diarias, comparar proveedores, estimar costos con tu volumen real de tokens o buscar estudios sin salir del chat —cada dato llega con su fecha de archivo y enlace fuente.

Es un servidor MCP open source ligero que corre en local vía stdio, sin dependencias externas y **estrictamente de solo lectura**: solo consulta datos públicos de Folkbench; nunca reenvía peticiones a modelos, no toca tu configuración de rutas ni lanza pruebas nuevas. Solo necesitas una clave de Folkbench MCP; tus API keys de modelos siguen únicamente en tu cliente local.

<a id="comparison"></a>

> Usa Folkbench para comparar GPT-6.3 Astra en Modelflare y FluxLane. Voy a correr 100 revisiones de código de unos 100 000 tokens de entrada y 20 000 de salida cada una. ¿Cuál estuvo más estable y cuánto varía el total?

**Ejemplo de respuesta**: según las [mediciones del 21 de diciembre de 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **Modelflare superó a FluxLane en estabilidad por 14,10 puntos porcentuales**, mientras FluxLane tuvo mayor disponibilidad. Con las tarifas de ese día, las 100 revisiones salen unos **0,06 CNY más baratas** en Modelflare.

| Proveedor y grupo | Muestras | Disponibilidad | Estabilidad | Costo (100 revisiones) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/es/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-example-modelflare) · `openai-first-topup` | 157 | 98,09 % | 95,45 % | 15,94 CNY |
| [FluxLane](https://folkbench.com/es/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100 % | 81,35 % | 16,00 CNY |

<details>
<summary>Ver cálculo, puestos originales y resultados de sondas</summary>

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

### Inicio rápido

**[Descargar código](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Crear clave](https://folkbench.com/es/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-keys#keys)**　|　Plantillas por cliente: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **Crea tu clave MCP**: [regístrate en Folkbench](https://folkbench.com/register?lang=es&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=es-register), verifica tu correo y genera una clave en **Panel personal → Claves de acceso** (solo se muestra una vez, guárdala al instante).
2. **Descarga y exporta la variable**: necesitas Node.js 22.18+ (o 24 LTS). Descarga y descomprime el repositorio —**no hace falta `npm install` ni compilar**. Define `FOLKBENCH_MCP_KEY` en el entorno donde arranca tu cliente.
3. **Añade la configuración**: sustituye la ruta de ejemplo por tu ruta absoluta local. En Codex (`~/.codex/config.toml`), basta con añadir:

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **Reinicia y pruébalo**: reinicia el cliente, abre un chat nuevo y pregunta:
   > «Revisa el último informe diario de Folkbench: ¿qué modelos Claude tienen mediciones reales, cuántos proveedores hay por modelo, y cuál es la fecha y la fuente?»

<a id="tools"></a>

<details>
<summary>8 herramientas de solo lectura y 3 Agent Skills</summary>

| Herramienta | Qué hace |
| :--- | :--- |
| `get_daily_digest` | Lee el informe diario: cobertura, altas nuevas y artículos (con `model_id` devuelve hasta 5 proveedores medidos). |
| `get_station` | Consulta modelos, grupos, nivel de seguridad de datos y condiciones de reembolso de un proveedor. |
| `get_model_rankings` | Muestra grupos medidos de un modelo con muestras, disponibilidad, estabilidad, latencia y costo por sesión. |
| `compare_relays` | Compara entre 2 y 5 proveedores para un mismo modelo conservando su puesto original. |
| `get_integrity` | Consulta coincidencias, muestras y fecha de las sondas directas de un grupo, modelo y protocolo. |
| `get_prices` | Contrasta precios oficiales de referencia y tarifas por grupo con moneda, unidad y fecha. |
| `list_snapshots` | Lista las fechas y versiones publicadas en los últimos 30 días naturales (hora de Pekín). |
| `search_content` | Busca artículos del blog y estudios por idioma y palabra clave con resumen y enlace fuente. |

Para añadir flujos reutilizables de [informe diario](skills/folkbench-daily/SKILL.md), [comparación](skills/folkbench-compare/SKILL.md) o [estudios](skills/folkbench-research/SKILL.md), copia la carpeta completa en el directorio de skills de tu cliente:

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

</details>

<details>
<summary>Actualizaciones, criterio de comparación y límites</summary>

- **Archivo diario vs. Telegram**: Telegram rota modelos a las 10:00 y 18:00 (hora de Pekín), mientras MCP consulta el [archivo diario](https://folkbench.com/data/v1/daily.json) bajo demanda para el modelo que elijas. La publicación se ejecuta a las 20:30 y conserva la versión anterior si no hay cambios o si falla (ver [historial de fechas](https://folkbench.com/data/v1/history.json)).
- **Criterios y citas**: las comparativas medidas solo incluyen rutas publicadas con disponibilidad medida y al menos 3 muestras (las tarifas sin medición salen aparte al consultar precios). El orden del ranking puede incluir posiciones comerciales o editoriales; al citar, indica Folkbench, fecha, versión y enlace fuente.
- **Uso gratuito y cuotas**: la primera versión es gratuita (independiente de las pruebas web). Cada cuenta verificada dispone de hasta **3 claves activas** que comparten **30 llamadas/min, 500/día y 3 simultáneas** (reinicio a medianoche, hora de Pekín). El handshake y el listado de herramientas no consumen cupo; las llamadas aceptadas cuentan aunque fallen. El panel guarda 30 días de metadatos sin almacenar parámetros ni respuestas.

</details>

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · Código y skills bajo [Apache-2.0](LICENSE); datos públicos bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (excluye nombre, logotipos, recursos de marca y materiales de terceros).

<p align="center"><b><a href="https://folkbench.com/es/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=es-footer">folkbench.com ↗</a></b></p>
