<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Tagesberichte, Relay-Vergleiche und Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/de/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Sponsoren](#sponsors) · [Folkbench MCP](#mcp) · [Schnellstart](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · **Deutsch** · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench · Benchmarks & Preise für KI-API-Relays

Bei Drittanbieter-Relays für Claude, GPT und Gemini kann selbst dasselbe Modell je nach Anbieter und Tarifgruppe völlig anders performen — Tempo, Stabilität bei langen Läufen und reale Kosten weichen oft stark ab. [Folkbench](https://folkbench.com/de/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-home) misst täglich Verfügbarkeit, Latenz, Preise und Modellkonsistenz. Du kannst die Ranglisten im Browser prüfen, deinen eigenen Endpunkt testen oder [Folkbench MCP](#mcp) anbinden und Vergleiche sowie Kostenrechnungen direkt im Coding-Assistenten erledigen.

[Ranglisten](https://folkbench.com/de/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-rankings) · [Anbieter vergleichen](https://folkbench.com/de/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-compare) · [Modellprüfungen](https://folkbench.com/de/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-arena) · [Schnelltest](https://folkbench.com/de/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-quick-test) · [Forschung](https://folkbench.com/de/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-research)

<details>
<summary>Direkteinstiege: Verzeichnis, Ranglisten, Schnelltest & Forschung</summary>

| Was du prüfen willst | Direkt hin |
| :--- | :--- |
| Welche Anbieter haben genau mein Modell? | [Verzeichnis](https://folkbench.com/de/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-stations) · [Relays vergleichen](https://folkbench.com/de/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-compare) |
| Halten lange Agent-Läufe durch? Wie schnell kommt das erste Token? | [Stabilität](https://folkbench.com/de/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-stability) · [Latenz](https://folkbench.com/de/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-latency) |
| Was kostet eine echte Coding-Session? | [Sitzungskosten](https://folkbench.com/de/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-cost) |
| Wie prüft Folkbench auf Modell-Downgrades? | [Modellprüfungen](https://folkbench.com/de/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-arena) · [Methodik](https://folkbench.com/de/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-methods) |
| Wo finde ich detaillierte Auswertungen und Studien? | [Blog](https://folkbench.com/de/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-blog) · [Forschung](https://folkbench.com/de/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-research) · [Forschungsseite](https://research.folkbench.com/) |

Wenn du eine bestehende Route kurz prüfen willst, nutze den [Schnelltest](https://folkbench.com/de/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-quick-test): ohne Anmeldung 2 Tests pro Tag, nach [Registrierung und Login](https://folkbench.com/register?lang=de&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-register) 5 pro Tag inklusive Abruf der Modellliste deines Endpunkts (Kontingent getrennt von MCP).

</details>

<a id="sponsors"></a>

## Sponsoren

Diese Anbieter unterstützen die täglichen Messungen und den Betrieb von Folkbench. Beschreibungen und Angebote stammen von den jeweiligen Sponsoren (aktuelle Konditionen bitte auf deren Websites prüfen; Links können Provisionen enthalten). Gesponserte Einträge sind strikt von den gemessenen Ranglisten getrennt.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_de"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_de"><b>Modelflare</b></a> ist ein KI-Gateway der in den USA registrierten Havenbyte LLC mit über 80 Modellen auf einer Plattform — darunter GPT, Claude, Gemini, Grok sowie Bild- und Videomodelle — offen für globale Partnerschaften und Unternehmenskunden.</p>
<p><b>Garantie der Cache-Trefferquote:</b> Ausgewählte OpenAI-Gruppen (Price Priority, Stable, Premium) garantieren je nach Gruppe 65 %, 75 % oder 85 % tägliche Cache-Trefferquote. Fällt berechtigter Traffic darunter, schreibt Modelflare die Differenz nach der Abrechnung automatisch im Nutzungs-Dashboard gut.</p>
<p><b>Sondertarife:</b> Eine einmalige Aufladung ab US$20 schaltet die 0,015× GPT-Sondergruppe frei, ab US$50 die 0,1× Claude-Sondergruppe. Über <a href="https://folkbench.com/go/modelflare?source=readme_de">diesen exklusiven Link</a> gibt es US$0,25 Startguthaben.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_de"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_de"><b>FluxLane</b></a><br>API-Gateway für Entwicklerteams mit GPT, Claude, Gemini, DeepSeek und GLM — inklusive Policy-Routing, Multi-Route-Failover und Modellprüfberichten. Unternehmen und Hochschulen in China können Verträge, Rechnungen und Überweisungen anfragen. Preisfaktoren ab 0,1×, plus US$2 Testguthaben für Neukunden.</td>
</tr>
</table>

Interesse an einer Sponsoren-Platzierung? Alle Infos zum erweiterten Tarif gibt es unter [Dienst registrieren](https://folkbench.com/de/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-sponsors) (Freischaltung nach Prüfung).

<a id="mcp"></a>

## Folkbench MCP

Mit Folkbench in **Claude Code, Codex, Cursor oder VS Code** fragst du tägliche Messwerte, Anbietervergleiche, reale Token-Kosten und Folkbench-Studien direkt im Chat ab — immer mit Archivdatum und Quellenlink.

Der Server ist quelloffen, läuft leichtgewichtig lokal über stdio ohne Drittanbieter-Abhängigkeiten und arbeitet **strikt lesend**: Er liest nur veröffentlichte Folkbench-Daten, leitet keine Inferenzanfragen weiter, ändert keine Routen und startet keine neuen Tests. Du brauchst lediglich einen Folkbench-MCP-Schlüssel; deine Modell-API-Keys bleiben in deinem lokalen Client.

<a id="comparison"></a>

> Vergleiche mit Folkbench GPT-6.3 Astra bei Modelflare und FluxLane. Ich plane 100 Code-Reviews mit je ca. 100.000 Eingabe- und 20.000 Ausgabetokens — welche Gruppe war stabiler, und wie groß ist der Preisunterschied insgesamt?

**Beispielantwort**: Laut den [Messungen vom 21. Dezember 2026](https://folkbench.com/data/v1/daily/2026-12-21.json) lag **Modelflare bei der Stabilität 14,10 Prozentpunkte vorn**, während FluxLane die höhere Verfügbarkeit erreichte. Zu den Tagestarifen sind 100 Reviews bei Modelflare rund **0,06 CNY günstiger**.

| Anbieter und Gruppe | Stichproben | Verfügbarkeit | Stabilität | Kosten (100 Reviews) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/de/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-example-modelflare) · `openai-first-topup` | 157 | 98,09 % | 95,45 % | 15,94 CNY |
| [FluxLane](https://folkbench.com/de/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100 % | 81,35 % | 16,00 CNY |

<details>
<summary>Rechenweg, veröffentlichte Ränge und Prüfergebnisse ansehen</summary>

Beide [GPT-6.3 Astra](https://folkbench.com/de/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-example-model)-Gruppen wurden im selben 24h-Fenster gemessen: 20. Dezember 13:00 bis 21. Dezember 13:00 UTC. Preise in CNY pro Million Tokens:

| Rang | Anbieter | Eingabe | Ausgabe | Übereinstimmungen / vergleichbar |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689 / 690 |
| 6 | FluxLane | 0,80 | 4,00 | Keine Daten |

100 Reviews entsprechen 10 Mio. Eingabe- und 2 Mio. Ausgabetokens, gerechnet mit ungerundeten Sätzen (ohne Cache-Rabatte, Retries oder Zusatzgebühren):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

Die Direktprüfung für Modelflare lief am 21. Dezember um 00:15 UTC; für diese FluxLane-Gruppe enthält das Archiv keine vergleichbare Direktprüfung.

- Snapshot: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Reproduzierbare Argumente für `compare_relays` (nach 30 Tagen über das obige Archiv-JSON prüfbar; aktuelle Daten über `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

### Schnellstart

**[Quellcode laden](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Schlüssel erstellen](https://folkbench.com/de/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-keys#keys)**　|　Client-Vorlagen: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **MCP-Schlüssel holen:** [Bei Folkbench registrieren](https://folkbench.com/register?lang=de&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-register), E-Mail bestätigen und unter **Persönlicher Bereich → Zugriffsschlüssel** einen Schlüssel erstellen (wird nur einmal angezeigt, sofort speichern).
2. **Entpacken & Umgebungsvariable setzen:** Voraussetzung ist Node.js 22.18+ (oder 24 LTS). Repo laden und entpacken — **kein `npm install` und kein Build nötig**. Den Schlüssel als `FOLKBENCH_MCP_KEY` in der Startumgebung deines Clients setzen.
3. **Im Client eintragen:** Vorlage aus der [Client-Konfiguration](docs/clients.md#setup) übernehmen und den absoluten Pfad einsetzen. Für [Codex](https://developers.openai.com/codex/mcp/) reicht dieser Block in `~/.codex/config.toml`:

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **Neu starten & ausprobieren:** Client neu starten und im neuen Chat fragen:
   > „Schau in den neuesten Folkbench-Tagesbericht: Welche Claude-Modelle haben aktuelle Messungen, wie viele Anbieter gibt es je Modell, und was sind Archivdatum und Quelle?“

### Typische Fragen für den Alltag

| Aufgabe | Direkt in den Chat kopieren |
| :--- | :--- |
| Tagesbericht prüfen | Schau im neuesten Folkbench-Bericht nach Claude-Modellen mit Messwerten. Sobald ich eines auswähle, vergleiche Stichproben, Verfügbarkeit und Stabilität je Gruppe mit Quellenlink. |
| Token-Kosten schätzen | Hol mir bei Folkbench die Ein- und Ausgabepreise für GPT-6.3 Astra und rechne 100.000 Eingabe- plus 20.000 Ausgabetokens nach Währung getrennt durch (fehlende Preise überspringen). |
| Gemini-Latenz vergleichen | Such bei Folkbench gemessene Gemini-Modelle heraus und vergleiche im aktuellen Ranking Zeit bis zum ersten Token, Stichprobengröße und Zeitfenster. |
| Direktprüfungen ansehen | Prüf bei Folkbench die Direktproben für einen bestimmten Anbieter, ein Modell und eine Gruppe — zeig Trefferquote, Stichproben, Zeitstempel und sag Bescheid, falls nichts vorliegt. |
| Studien durchsuchen | Such Folkbench-Studien zur Reasoning-Intensität heraus und gib mir Datum, Kernaussagen und Originallink. |

<a id="tools"></a>

<details>
<summary>8 integrierte Read-only-Tools</summary>

| Tool | Zweck |
| :--- | :--- |
| `get_daily_digest` | Tagesbericht für heute oder ein bestimmtes Datum: Abdeckung, neue Relays und Artikel (mit `model_id` bis zu 5 gemessene Relays). |
| `get_station` | Anbieter nach Name oder Slug: gelistete Modelle, Gruppen, Datensicherheit und Erstattungsregeln. |
| `get_model_rankings` | Gemessene Gruppen eines Modells mit Stichproben, Verfügbarkeit, Stabilität, Latenz und geschätzten Sitzungskosten. |
| `compare_relays` | Vergleicht 2–5 Anbieter für genau ein Modell unter Beibehaltung der ursprünglichen Ränge. |
| `get_integrity` | Datierte Direktprüfungen für denselben Anbieter, dasselbe Modell, Protokoll und dieselbe Gruppe. |
| `get_prices` | Offizielle Referenzpreise neben Gruppenangeboten mit Einheit, Währung und Datum. |
| `list_snapshots` | Veröffentlichte Archivdaten und Versionen der letzten 30 Kalendertage (Pekinger Zeit). |
| `search_content` | Durchsucht Blogartikel und Forschung nach Stichwort und Sprache samt Zusammenfassung und Link. |

</details>

<a id="skills"></a>

### 3 optionale Agent Skills

Für wiederkehrende Tagesvergleiche, Kostenrechnungen oder Quellenrecherchen kannst du die gewünschten Ordner (inkl. `SKILL.md`) einfach ins Skills-Verzeichnis deines Clients legen:

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md) — Vergleicht die letzten beiden Tagesberichte auf deutliche Verfügbarkeits-Ausreißer
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md) — Rechnet den Tagespreisunterschied für dein Token-Volumen (z. B. 1 Mio. Ein- / 200k Ausgabetokens)
- [**folkbench-research**](skills/folkbench-research/SKILL.md) — Findet und zitiert Folkbench-Studien etwa zur Reasoning-Intensität

<details>
<summary>FAQ & Nutzungsgrenzen</summary>

**Ist Platz 1 im Ranking automatisch am besten für meine Last?**
Schau zuerst auf das exakte Modell und die Gruppe. Für lange Agent-Läufe zählen Stabilität und Stichprobengröße; für interaktive Nutzung vor allem die Zeit bis zum ersten Token. Mit `compare_relays` vergleichst du 2–5 Anbieter am selben Tag, mit `get_prices` prüfst du die Tarife.

**Erkennt der Server sicher, ob ein Anbieter Modelle austauscht?**
Er liefert veröffentlichte Direktprüfungen für Anbieter, Modell, Gruppe und Protokoll — eine einzelne Antwort oder Quote ist noch kein Beweis. Für deinen eigenen Endpunkt nutze den Website-Schnelltest und poste keine Anbieter-API-Keys in den Chat.

**Ist das derselbe Bericht wie in Telegram?**
In Telegram rotiert um 10:00 und 18:00 Uhr Pekinger Zeit jeweils ein Modell. MCP liest das [Tagesarchiv](https://folkbench.com/data/v1/daily.json) auf Abruf für das gewünschte Modell. Das Archiv wird um 20:30 Uhr aktualisiert (bleibt unverändert, falls es keine neuen Daten gibt oder ein Lauf fehlschlägt — siehe [veröffentlichte Daten](https://folkbench.com/data/v1/history.json)). MCP liest und schreibt keine Gruppennachrichten.

**Worauf achten beim Vergleichen und Zitieren?**
Bitte nenne Folkbench, Archivdatum, Version und Quell-URL. Gemessene Vergleiche enthalten nur veröffentlichte Routen mit gemessener Verfügbarkeit und mindestens 3 Stichproben; reine Preisangebote erscheinen separat in Preisabfragen. Die Listenreihenfolge kann kommerzielle oder redaktionelle Platzierungen enthalten — prüfe daher immer Modell, Gruppe, Zeitfenster und Einheiten; fehlende Werte bleiben leer.

**Preise & Limits**
Die erste Version ist kostenlos und getrennt von den Website-Tests kontingentiert:
- Bis zu **3 aktive Schlüssel** je bestätigtem Konto, gemeinsam **30 Aufrufe/Min., 500/Tag und 3 parallel** (Reset um Mitternacht Pekinger Zeit).
- Handshake und Tool-Erkennung sind frei; angenommene Tool-Aufrufe zählen auch bei Ausführungsfehlern.
- Das Dashboard speichert 30 Tage Metadaten, aber weder Argumente noch Antworten.

</details>

### Community & Lizenz

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench-Blog](https://folkbench.com/de/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-blog)

Bei Bugs oder Problemen gib im Issue bitte Client-Version, Modell, Archivdatum und Schritte zur Reproduktion an — und entferne vorab alle Schlüssel sowie persönlichen Daten.

Code und Skills stehen unter [Apache-2.0](LICENSE), öffentliche Snapshots unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Name, Logo und Markenmaterial von Folkbench sowie Inhalte Dritter bleiben vorbehalten.

<p align="center"><b><a href="https://folkbench.com/de/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=de-footer">folkbench.com ↗</a></b></p>
