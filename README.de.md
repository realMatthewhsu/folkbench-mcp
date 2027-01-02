<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · Tagesberichte, Relay-Vergleiche und Agent Skills">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/de/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Sponsoren](#sponsors) · [Ohne Anmeldung testen](#remote) · [Funktionsweise](#mcp) · [Praxisbeispiel](#comparison) · [Schnellstart](#quickstart) · [10 MCP-Tools](#tools) · [Agent Skills](#skills)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · **Deutsch** · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**Versorge deinen KI-Coding-Agenten mit aktuellen Messwerten, Preisen und Direktprüfungen für API-Relays.**

**[Ohne Anmeldung testen](#remote)** · `https://folkbench.com/mcp` · [Lokaler Client mit persönlichem Schlüssel](#quickstart)

<a id="sponsors"></a>

## Sponsoren

Diese Anbieter unterstützen die täglichen Messungen und den Betrieb von Folkbench. Beschreibungen und Angebote stammen von den jeweiligen Sponsoren (aktuelle Bedingungen bitte direkt auf deren Websites prüfen; über die Links kann eine Provision anfallen). Bezahlte Platzierungen sind vollständig getrennt von den gemessenen Ranglisten und MCP-Daten.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_de"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_de"><b>Modelflare</b></a> ist ein KI-Gateway von Havenbyte LLC, einem in den USA registrierten Unternehmen, das über eine Plattform mehr als 200 Modelle bietet — darunter GPT, Claude, Gemini, Grok sowie Bild- und Videomodelle. Geschäftspartnerschaften und Unternehmensanfragen aus aller Welt sind willkommen. Modelflare kann auch Rechnungen ausstellen.</p>
<p><b>Garantie der Cache-Trefferquote:</b> Ausgewählte OpenAI-Gruppen der Kategorien Price Priority, Stable und Premium garantieren eine tägliche Cache-Trefferquote von 65 %, 75 % oder 85 %, je nach Gruppe. Liegen berechtigte Anfragen unter dem Zielwert, schreibt Modelflare die Differenz nach der Abrechnung in der Nutzungsübersicht gut.</p>
<p><b>Sondertarife:</b> Eine einzelne Aufladung von US$20 schaltet die GPT-Sondergruppe mit dem Preisfaktor 0,015× frei; eine einzelne Aufladung von US$50 schaltet die Claude-Sondergruppe mit dem Preisfaktor 0,1× frei. Bei Registrierung über <a href="https://folkbench.com/go/modelflare?source=readme_de">diesen exklusiven Link</a> gibt es US$0,25 Startguthaben.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_de"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_de"><b>FluxLane</b></a><br>Ein API-Gateway für Entwicklerteams, die GPT, Claude, Gemini, DeepSeek und GLM nutzen — mit richtlinienbasiertem Routing, Ausweichrouten und Modellprüfberichten. Unternehmen und Hochschulen in China können Verträge, Rechnungen und Überweisungen anfragen. Preisfaktoren beginnen bei 0,1×, neue Nutzer erhalten CN¥2 Testguthaben.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_de"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_de"><b>CheapAI</b></a> bietet einen günstigen, einfachen API-Zugang zu großen Sprachmodellen. Guthaben lässt sich ab 20 CNY mit mehreren gängigen Zahlungsmethoden aufladen. Das Angebot richtet sich an alle, die häufig programmieren, Skripte im Stapelbetrieb ausführen oder mit einem knappen Budget arbeiten.</p>
<p>Der <b>dynamische Preisfaktor</b> passt sich automatisch in Echtzeit an die freie Kapazität im Kontenpool an. Bei GPT kann er auf 0,06× sinken. Ziel ist es, die Kosten pro Aufruf zu senken und die Verfügbarkeit des Dienstes möglichst zu erhalten.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_de"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_de"><b>Modelpure</b></a> bietet Entwicklern und Unternehmen weltweit über 200 Modelle zur Auswahl, darunter 48 Sprachmodelle wie GPT, Claude, Gemini und DeepSeek, 71 Bildmodelle wie gpt-image, nano-banana, wan und seedream sowie 86 Videomodelle wie seedance, kling, wan und MiniMax. Beliebte neue Modelle ergänzen laufend das breite Angebot.</p>
<p><b>Agenten-Ökosystem</b> · Zu den verschiedenen Anbindungsmöglichkeiten gehört eine CLI für die Einrichtung per Klick. Binde über 60 gängige Agenten wie WorkBuddy, Doubao Work, Qwen Work, Codex und Claude Code schnell ein und analysiere Verbrauch und Kosten für jeden Agenten separat. So nutzt du bessere Modelle in deinen vertrauten Tools.</p>
<p><b>Cache-Garantie</b> · Ausgewählte GPT-Gruppen garantieren eine tägliche Cache-Trefferquote von bis zu 85 %. Bei Unterschreitung wird die Differenz automatisch ausgeglichen.</p>
<p><b>Aufladegarantie</b> · Innerhalb von 24 Stunden sind Rückerstattungen ohne Angabe von Gründen möglich. Für kurze Zeit erhältst du <a href="https://folkbench.com/go/modelpure?source=readme_de">bei der Registrierung 0,25 US$ Startguthaben</a>. Registriert sich jemand auf deine Einladung hin, könnt ihr beide jeweils 8 % des tatsächlich gezahlten Betrags als Bonusguthaben erhalten.</p>
<p><b>Modellangebote</b> · Eine einzelne Aufladung ab 20 US$ schaltet die Claude-Gruppe mit dem Faktor 0,085 frei, ab 50 US$ die GPT-Gruppe mit dem Faktor 0,015. Der gestaffelte Aufladebonus beträgt bis zu 15 %. Bei Aufladungen mit Kryptowährungen kommen 3 % hinzu, insgesamt also bis zu 18 %.</p>
</td>
</tr>
</table>

Interesse an einem Sponsoring? Auf [Dienst registrieren](https://folkbench.com/de/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-sponsors) findest du alle Details zum erweiterten Tarif und zu README-Sponsorenplätzen (Veröffentlichung nach Prüfung).

<a id="remote"></a>

## Ohne Anmeldung testen

Füge in deinem Client einen Remote-MCP-Server hinzu, wähle **Streamable HTTP** und füge die folgende URL ein. Du brauchst weder Node.js noch einen Schlüssel.

```text
https://folkbench.com/mcp
```

> Prüfe mit Folkbench die gemessene Verfügbarkeit und die Preise für GPT-6.3 Astra. Verlinke die Quellen.

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · Liefert die gemessenen Gruppen der aktuellen Verfügbarkeitsrangliste, Stichprobengrößen, zugehörige Preise und Quellen. Gib die Version an. Bei Mehrdeutigkeit erscheinen nur mögliche Modelle.
- `get_station` · Suche Anbieter nach Name oder Kurzkennung.
- `get_daily_digest` · Zeige Abdeckung und ausgewählte Modelle des neuesten öffentlichen Archivs.
- `search_content` · `{"kind":"brief","locale":"de"}` · Aktuelle Kurzmeldungen abrufen. Für Blogbeiträge `kind` auf `blog` setzen, für Studien auf `research`.

Für alle vier Tools zusammen gilt eine Abfrage pro IPv4-Adresse oder IPv6-Netz `/64` alle 60 Minuten mit bis zu drei Ergebnissen. Verbindungsaufbau und Tool-Erkennung sind frei. Angenommene Abfragen zählen auch bei Fehlern. Beachte bei Überschreitung die Wartezeit in `Retry-After`.

[Lokaler Client mit persönlichem Schlüssel →](#quickstart)

<a id="mcp"></a>

## Lokaler Client mit persönlichem Schlüssel

Folkbench MCP ist ein leichtgewichtiger, lokaler **Model Context Protocol (MCP)-Server** ohne Drittanbieter-Abhängigkeiten (**10 schreibgeschützte Tools**) samt **3 einsatzbereiten Agent Skills**, der **Claude Code, Codex, Cursor und VS Code** direkt mit den täglichen Messungen von [Folkbench](https://folkbench.com/de/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-home) verbindet. Stelle eine Frage im Chat — dein Agent vergleicht 2–5 Anbieter im selben Zeitfenster, kalkuliert reale Token-Kosten, prüft Direktproben und zitiert Archivdatum, Version und Quell-URL.

Für Verlauf, Vergleiche, Filter und detaillierte Prüfergebnisse nutze den lokalen stdio-Client. Nach Bestätigung deiner E-Mail erhältst du einen kostenlosen Schlüssel für 500 Aufrufe pro Konto und Tag.

```mermaid
flowchart LR
    A["KI-Coding-Agent<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp (lokal)<br/>stdio · JSON-RPC · 0 Abhängigkeiten"]
    C["Folkbench MCP API<br/>folkbench.com/api/mcp"]
    D["10 Schreibgeschützte Tools<br/>Digest · Ranglisten · Vergleich · Preise · Proben · Forschung"]

    A -- "lokales stdio (nur Toolname & Argumente)" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "Ergebnisse mit Archivdatum, Version & Quelle" --> A
```

- **Keine Drittanbieter-Abhängigkeiten:** Läuft als `src/server.ts` direkt auf Node.js 22.18+ / 24 LTS — ohne `npm install` und ohne Build-Schritt.
- **Strikt schreibgeschützt:** Liest ausschließlich veröffentlichte Folkbench-Archive — **leitet keine Inferenzanfragen weiter, wechselt keine Routen und startet keine neuen Tests**.
- **Saubere Schlüsseltrennung:** Benötigt nur einen Folkbench-MCP-Schlüssel; API-Schlüssel deiner Modellanbieter bleiben sicher im lokalen Client.

<a id="comparison"></a>

## Praxisbeispiel: ein Prompt, verifizierter Vergleich & Kostenrechnung

> Vergleiche mit Folkbench GPT-6.3 Astra bei Modelflare und FluxLane. Ich brauche 100 Code-Reviews, jedes mit 100.000 Eingabe- und 20.000 Ausgabetokens. Welche Gruppe war stabiler, und wie groß ist der Unterschied bei den Gesamtkosten?

Dein Agent lädt automatisch dasselbe Messfenster und rechnet nach:

**Beispielantwort** · In den [Messungen vom 21. Dezember 2026](https://folkbench.com/data/v1/daily/2026-12-21.json) lag **Modelflare bei der Stabilität 14,10 Prozentpunkte höher**, während FluxLane die höhere Verfügbarkeit erreichte. Zu den erfassten Preisen wären 100 Reviews bei Modelflare etwa **0,06 CNY günstiger**.

| Anbieter und Gruppe | Stichproben | Verfügbarkeit | Stabilität | Kosten für 100 Reviews |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/de/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-example-modelflare) · `openai-first-topup` | 157 | 98,09 % | 95,45 % | 15,94 CNY |
| [FluxLane](https://folkbench.com/de/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100 % | 81,35 % | 16,00 CNY |

<details>
<summary>Tool-Argumente, Rechnung, veröffentlichte Ränge und Prüfergebnisse ansehen</summary>

Beide Gruppen von [GPT-6.3 Astra](https://folkbench.com/de/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-example-model) teilen dasselbe 24-Stunden-Fenster vom 20. Dezember, 13:00 Uhr, bis zum 21. Dezember, 13:00 Uhr UTC. Preise in CNY je Million Tokens:

| Rang | Anbieter | Eingabe | Ausgabe | Übereinstimmungen / vergleichbare Antworten |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689/690 |
| 6 | FluxLane | 0,80 | 4,00 | Keine Daten |

100 Reviews verbrauchen 10 Millionen Eingabe- und 2 Millionen Ausgabetokens, berechnet aus ungerundeten Sätzen (ohne Cache-Rabatte, Wiederholungen und Zusatzgebühren):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

Die Direktprüfung von Modelflare wurde am 21. Dezember um 00:15 UTC gemessen; dieses Archiv enthält keine vergleichbare Direktprüfung für diese FluxLane-Gruppe.

- Snapshot: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Reproduzierbare `compare_relays`-Argumente (nach 30 Tagen über den Archivlink oben prüfen; für aktuelle Daten `list_snapshots` aufrufen):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

### Weitere Prompts für deinen Agenten

| Ziel | Direkt in den Assistenten kopieren | Aufgerufene Tools |
| :--- | :--- | :--- |
| Tagesabdeckung prüfen | Liste Claude-Modelle mit gemessenen Routen im neuesten Folkbench-Bericht. Lass mich eines wählen und vergleiche dann Stichproben, Verfügbarkeit und Stabilität jeder Gruppe an diesem Datum. Verlinke die Quelle. | `get_daily_digest` → `get_model_rankings` |
| Token-Kosten schätzen | Vergleiche auf Folkbench die Preise von GPT-6.3 Astra für 100.000 Eingabe- und 20.000 Ausgabetokens. Gruppiere die Schätzungen nach Währung und markiere fehlende Preise. | `get_prices` |
| Gemini-Latenz vergleichen | Finde mit Folkbench Gemini-Modelle mit Messungen. Lass mich eines wählen und vergleiche dann die Zeit bis zum ersten Token, die Stichprobe und das Beobachtungsfenster auf der aktuellen Liste. Markiere fehlende Daten. | `get_daily_digest` → `get_model_rankings` |
| Direktprüfungen ansehen | Frag mich nach Anbieter, Modell und Gruppe. Hole die passenden Direktprüfungen von Folkbench. Zeige Übereinstimmungen, vergleichbare Antworten, Zeitstempel und Quellen. Markiere fehlende Belege. | `get_integrity` |
| Forschung durchsuchen | Finde Folkbench-Forschung zur Reasoning-Intensität. Gib mir zu jeder Arbeit Datum, Zusammenfassung und den Link zum Original. | `search_content` |

<a id="quickstart"></a>

## Einrichtung in 60 Sekunden

**[ZIP herunterladen](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Kostenlosen Schlüssel erstellen](https://folkbench.com/de/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-keys#keys)**　|　Clients: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. Code holen & MCP-Schlüssel anlegen (ohne `npm install`)

Benötigt **Node.js 22.18+ oder 24 LTS**. Repository klonen (oder ZIP herunterladen und entpacken):

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

Anschließend [bei Folkbench registrieren](https://folkbench.com/register?lang=de&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-register), E-Mail bestätigen, unter **Persönlicher Bereich → Zugriffsschlüssel** einen Schlüssel erstellen (wird nur einmal angezeigt) und als Umgebungsvariable `FOLKBENCH_MCP_KEY` setzen.

### 2. Client verbinden

Ersetze den Beispielpfad durch deinen absoluten Pfad zu `folkbench-mcp/src/server.ts` (für Cursor und VS Code siehe die [Anleitung zur Client-Konfiguration](docs/clients.md#setup)):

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

**Codex** (`~/.codex/config.toml` · [Codex MCP-Doku](https://developers.openai.com/codex/mcp/))

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. Neu starten & testen

Starte deinen Client neu, öffne einen frischen Chat und frage:

> „Liste anhand des neuesten Folkbench-Berichts die Claude-Modelle mit Messungen, die Zahl der Anbieter je Modell, das Archivdatum und die Quelle.“

<a id="tools"></a>

## 10 integrierte schreibgeschützte MCP-Tools

Nach der Verbindung erkennt dein Client alle 10 Tools automatisch und ruft sie bei Bedarf auf:

| Kategorie | Tool | Funktion für deinen Agenten |
| :--- | :--- | :--- |
| **Tagesbericht & Snapshots** | `get_daily_digest` | Aktueller oder datierter Tagesbericht: Modellabdeckung, neue Relays und aktuelle Artikel (mit `model_id` bis zu 5 gemessene Relays). |
| | `list_snapshots` | Veröffentlichte Archivdaten und Snapshot-Versionen der letzten 30 Kalendertage nach Pekinger Zeit. |
| **Modell- und Anbietersuche** | `search_models` | Bestimmt anhand von Namen und Aliasen die genauen Modell-IDs, getrennt nach Version. |
| | `find_relays` | Filtert gemessene Gruppen nach Verfügbarkeit, Zeit bis zum ersten Token, Sicherheitsstufe oder Budget und schätzt die Kosten anhand der Ein- und Ausgabetokens. |
| **Ranglisten & Vergleich** | `get_model_rankings` | Gemessene Gruppen eines Modells mit Stichproben, Verfügbarkeit, Stabilität, Latenz und geschätzten Sitzungskosten. |
| | `compare_relays` | Direkter Vergleich von 2–5 Anbietern für genau ein Modell unter Beibehaltung der ursprünglichen Ränge. |
| **Anbieter & Preise** | `get_station` | Suche nach Name oder Slug: gelistete Modelle, Gruppen, Datensicherheit und Erstattungsbedingungen. |
| | `get_prices` | Offizielle Referenzpreise neben Gruppenangeboten mit Einheit, Währung und Datum. |
| **Prüfungen & Forschung** | `get_integrity` | Datierte Direktprüfungen für dieselbe Station, dasselbe Modell, dasselbe Protokoll und dieselbe Gruppe. |
| | `search_content` | Mit `kind` erscheinen je Seite bis zu drei Treffer mit Titel, Kurzfassung, Datum und Link zum Original. `locale` legt die Sprache fest, `query` den Suchbegriff. Ohne `kind` werden Blog und Studien gemeinsam durchsucht. |

<a id="skills"></a>

## 3 einsatzbereite Agent Skills

Zusätzlich zu den MCP-Tools enthält dieses Repository 3 Workflow-Skills nach der Agent-Skills-Spezifikation, damit dein Agent Daten sauber abgleicht, Währungen trennt und Quellen korrekt zitiert.

**Installation mit einem Befehl:**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

Alternativ kannst du jeden Skill-Ordner (inklusive `SKILL.md`) manuell kopieren: [Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Skill | Ideal für | Beispiel-Prompt |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | Vergleich der letzten beiden Tagesberichte auf Verfügbarkeitsänderungen | „Vergleiche Abdeckung und Verfügbarkeit der letzten beiden Veröffentlichungsdaten.“ |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | Kosten- und Stabilitätsvergleich für dein tägliches Token-Volumen | „Vergleiche diese beiden Gruppen bei 1 Mio. Eingabe- und 200.000 Ausgabetokens pro Tag.“ |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | Blogbeiträge, Studien oder Kurzmeldungen finden und zitieren | „Fasse die drei neuesten Kurzmeldungen von Folkbench auf Deutsch zusammen. Gib jeweils Datum und Link an.“ |

## Folkbench im Web & FAQ

Lieber direkt im Browser stöbern oder einen eigenen Endpunkt testen?

[Ranglisten](https://folkbench.com/de/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-rankings) · [Anbieter vergleichen](https://folkbench.com/de/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-compare) · [Modellprüfungen](https://folkbench.com/de/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-arena) · [Schnelltest](https://folkbench.com/de/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-quick-test) · [Forschung](https://folkbench.com/de/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-research)

<details>
<summary>Verzeichnis, Messungen und Methodik im Überblick</summary>

| Frage | Hier nachsehen |
| :--- | :--- |
| Wer bietet dieses Modell an? | [Verzeichnis](https://folkbench.com/de/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-stations) · [Relays vergleichen](https://folkbench.com/de/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-compare) |
| Wie halten lange Aufgaben durch? Wie schnell beginnt die Antwort? | [Stabilität](https://folkbench.com/de/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-stability) · [Latenz](https://folkbench.com/de/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-latency) |
| Was kann eine Coding-Sitzung kosten? | [Sitzungskosten](https://folkbench.com/de/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-cost) |
| Wie prüft Folkbench das Modellverhalten? | [Modellprüfungen](https://folkbench.com/de/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-arena) · [Methodik](https://folkbench.com/de/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-methods) |
| Wo kann ich die Experimente nachlesen? | [Blog](https://folkbench.com/de/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-blog) · [Forschung](https://folkbench.com/de/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-research) · [Forschungsseite](https://research.folkbench.com/) |

Mit einem [Schnelltest](https://folkbench.com/de/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-quick-test) prüfst du eine Route, die du bereits nutzt — Gäste haben 2 Prüfungen pro Tag, [nach der Registrierung](https://folkbench.com/register?lang=de&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-register) 5 pro Tag plus Zugriff auf die Modellliste deines eigenen Endpunkts (getrenntes Kontingent von MCP).

</details>

<details>
<summary>FAQ und kostenlose Nutzungsgrenzen</summary>

**Sollte ich einfach Platz 1 der Rangliste wählen?**
Prüfe zuerst das genaue Modell und die Tarifgruppe. Für lange Agent-Läufe zählen Stabilität und Stichprobengröße; für interaktive Chats die Zeit bis zum ersten Token. Nutze `compare_relays` für den Vergleich von 2–5 Anbietern am selben Datum und `get_prices` für aktuelle Angebote.

**Kann der MCP-Server einen Modellaustausch beweisen?**
Er liefert veröffentlichte Direktprüfungen für einen bestimmten Anbieter, ein Modell, eine Gruppe und ein Protokoll — eine einzelne Antwort oder Quote allein ist kein Beweis. Teste deinen eigenen Endpunkt über den Website-Schnelltest und halte Anbieterschlüssel aus Chats heraus.

**Ist das derselbe Bericht wie in Telegram?**
Die Telegram-Gruppe veröffentlicht um 10:00 und 18:00 Uhr Pekinger Zeit abwechselnd ausgewählte Modelle. MCP liest das [Tagesarchiv](https://folkbench.com/data/v1/daily.json) auf Abruf für jedes gefragte Modell. Die Veröffentlichung erfolgt um 20:30 Uhr Pekinger Zeit (bei unveränderten Daten oder Fehlern bleibt der vorherige Stand aktiv — siehe [veröffentlichte Daten](https://folkbench.com/data/v1/history.json)). MCP liest und schreibt keine Gruppennachrichten.

**Wie zitiere oder interpretiere ich einen Vergleich?**
Nenne Folkbench, Archivdatum, Snapshot-Version und Quell-URL. Gemessene Tabellen enthalten nur veröffentlichte Routen mit gemessener Verfügbarkeit und mindestens 3 Stichproben; reine Katalogeinträge erscheinen separat bei den Preisen. Die veröffentlichte Reihenfolge kann kommerzielle oder redaktionelle Platzierungen enthalten — prüfe daher immer Modell, Gruppe, Zeitfenster, Währung und Einheiten (fehlende Felder bleiben leer).

**Preise & Nutzungsgrenzen**
Die erste Version ist kostenlos und zählt getrennt von den Website-Schnelltests:
- Bis zu **3 aktive Schlüssel** pro bestätigtem Konto teilen sich **30 Aufrufe/Min., 500 Aufrufe/Tag und 3 gleichzeitige Aufrufe** (Reset um Mitternacht Pekinger Zeit).
- Handshakes und Tool-Erkennung sind kostenlos; angenommene Tool-Aufrufe zählen auch bei Ausführungsfehlern.
- Das Dashboard speichert 30 Tage Aufruf-Metadaten, niemals aber Argumente oder Antworten.

</details>

### Community & Lizenz

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench-Blog](https://folkbench.com/de/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=de-blog)

Fehler gefunden? Eröffne ein Issue mit Client-Version, Modell, Archivdatum und Schritten zur Reproduktion (Schlüssel und personenbezogene Daten vorher entfernen).

Quellcode und Skills stehen unter [Apache-2.0](LICENSE); öffentliche Snapshots unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Name, Logo und Markenbilder von Folkbench sowie Materialien Dritter bleiben vorbehalten.

<p align="center"><b><a href="https://folkbench.com/de/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=de-footer">folkbench.com ↗</a></b></p>
