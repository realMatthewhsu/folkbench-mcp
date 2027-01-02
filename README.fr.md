<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · Rapports quotidiens, comparaison de relais et compétences d’agent">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/fr/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Sponsors](#sponsors) · [Essayer sans se connecter](#remote) · [Fonctionnement](#mcp) · [Exemple concret](#comparison) · [Démarrage rapide](#quickstart) · [10 Outils MCP](#tools) · [Agent Skills](#skills)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Français** · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**Donnez à votre agent de code un accès en direct aux mesures, prix et contrôles d’intégrité des relais API.**

**[Essayer sans se connecter](#remote)** · `https://folkbench.com/mcp` · [Client local avec clé personnelle](#quickstart)

<a id="sponsors"></a>

## Sponsors

Ces fournisseurs financent en partie les mesures quotidiennes et l’exploitation de Folkbench. Les descriptions et offres ci-dessous sont fournies par chaque sponsor (vérifiez leurs conditions actuelles sur leur site ; les liens peuvent générer une commission). Les emplacements sponsorisés sont entièrement séparés des classements mesurés et des données MCP.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_fr"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_fr"><b>Modelflare</b></a> est une passerelle d’IA exploitée par Havenbyte LLC, société enregistrée aux États-Unis, donnant accès à plus de 200 modèles — dont GPT, Claude, Gemini, Grok ainsi que la génération d’images et de vidéos — sur une seule plateforme. Les partenariats commerciaux et demandes d’entreprises du monde entier sont les bienvenus. Modelflare peut également émettre des factures.</p>
<p><b>Garantie de taux de succès du cache :</b> certains groupes OpenAI des catégories Price Priority, Stable et Premium garantissent un taux quotidien de succès du cache de 65 %, 75 % ou 85 %, selon le groupe. Si les requêtes éligibles restent sous l’objectif, Modelflare crédite automatiquement la différence dans votre tableau d’utilisation après règlement.</p>
<p><b>Tarifs spéciaux :</b> un seul rechargement de 20 US$ débloque le groupe GPT à tarif spécial (coefficient 0,015×), et un seul rechargement de 50 US$ débloque le groupe Claude à tarif spécial (coefficient 0,1×). Inscrivez-vous via <a href="https://folkbench.com/go/modelflare?source=readme_fr">ce lien exclusif</a> pour recevoir 0,25 US$ de crédit d’essai.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_fr"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_fr"><b>FluxLane</b></a><br>Passerelle API conçue pour les équipes utilisant GPT, Claude, Gemini, DeepSeek et GLM, avec routage par règles, bascule multi-routes et rapports d’évaluation des modèles. Les entreprises et universités en Chine peuvent demander contrats, factures et virements. Les coefficients commencent à 0,1×, avec CN¥2 de crédit d’essai pour les nouveaux comptes.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_fr"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_fr"><b>CheapAI</b></a> propose un accès simple et économique aux grands modèles de langage via une API. Les recharges commencent à 20 CNY et plusieurs moyens de paiement courants sont acceptés. Le service s’adresse aux développeurs qui codent souvent, exécutent des scripts par lots ou disposent d’un budget limité.</p>
<p>Le <b>coefficient tarifaire dynamique</b> s’ajuste automatiquement en fonction de la capacité disponible en temps réel dans le groupe de comptes. Pour GPT, il peut descendre à 0,06× afin de réduire le coût des appels tout en préservant autant que possible la disponibilité du service.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_fr"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_fr"><b>Modelpure</b></a> propose aux développeurs et aux entreprises du monde entier plus de 200 modèles, dont 48 modèles de langage comme GPT, Claude, Gemini et DeepSeek, 71 modèles d’image comme gpt-image, nano-banana, wan et seedream et 86 modèles vidéo comme seedance, kling, wan et MiniMax. De nouveaux modèles populaires viennent régulièrement enrichir ce vaste catalogue.</p>
<p><b>Écosystème d’agents</b> · Plusieurs modes de connexion sont proposés, dont une CLI pour intégrer les agents en un clic. Connectez rapidement plus de 60 agents populaires comme WorkBuddy, Doubao Work, Qwen Work, Codex et Claude Code et analysez la consommation et les coûts de chacun. Profitez de meilleurs modèles dans vos outils habituels.</p>
<p><b>Garantie de cache</b> · Certains groupes GPT garantissent un taux quotidien de succès du cache allant jusqu’à 85 %. Tout écart en dessous de l’objectif est automatiquement compensé.</p>
<p><b>Garantie de recharge</b> · Vous pouvez demander un remboursement sous 24 heures sans avoir à vous justifier. Pour une durée limitée, <a href="https://folkbench.com/go/modelpure?source=readme_fr">recevez 0,25 $ US de crédit à l’inscription</a>. Si un ami s’inscrit sur votre invitation, vous pouvez chacun recevoir un bonus de 8 % du montant effectivement payé.</p>
<p><b>Offres sur les modèles</b> · Une recharge unique d’au moins 20 $ US débloque le groupe Claude au coefficient de 0,085× et une recharge d’au moins 50 $ US le groupe GPT au coefficient de 0,015×. Le bonus par palier atteint 15 %. Les recharges en cryptomonnaies donnent droit à 3 % supplémentaires, soit jusqu’à 18 % au total.</p>
</td>
</tr>
</table>

Intéressé par un sponsoring ? Consultez [Enregistrer votre service](https://folkbench.com/fr/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-sponsors) pour découvrir le forfait avancé et les emplacements sponsors dans le README (publiés après vérification).

<a id="remote"></a>

## Essayer sans se connecter

Ajoutez un serveur MCP distant dans votre client, choisissez **Streamable HTTP** et collez l’URL ci-dessous. Aucune installation de Node.js ni clé requise.

```text
https://folkbench.com/mcp
```

> Consulte sur Folkbench la disponibilité mesurée et les tarifs de GPT-6.3 Astra. Ajoute les liens vers les sources.

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · Obtenez les groupes mesurés du classement de disponibilité actuel, la taille des échantillons, les tarifs correspondants et les sources. Précisez la version. Un nom ambigu renvoie uniquement les modèles possibles.
- `get_station` · Recherchez un fournisseur par nom ou identifiant.
- `get_daily_digest` · Consultez la couverture et les modèles phares de la dernière archive publique.
- `search_content` · `{"kind":"brief","locale":"fr"}` · Consultez les dernières brèves. Pour `kind`, utilisez `blog` pour les articles ou `research` pour les études.

Les quatre outils partagent une requête toutes les 60 minutes par adresse IPv4 ou préfixe IPv6 `/64`, avec trois résultats au maximum. La connexion et la découverte des outils sont gratuites. Une requête acceptée compte même si elle échoue. En cas de dépassement, respectez le délai indiqué par `Retry-After`.

[Client local avec clé personnelle →](#quickstart)

<a id="mcp"></a>

## Client local avec clé personnelle

Folkbench MCP est un **serveur Model Context Protocol (MCP)** local, léger et sans dépendance externe (**10 outils en lecture seule**) accompagné de **3 Agent Skills prêtes à l’emploi**, qui relie **Claude Code, Codex, Cursor et VS Code** directement aux mesures quotidiennes de [Folkbench](https://folkbench.com/fr/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-home). Posez une question dans le chat : votre agent compare automatiquement 2 à 5 fournisseurs sur la même fenêtre, estime le coût réel en jetons, vérifie les sondes directes et cite la version exacte de l’instantané et l’URL source.

Pour l’historique, les comparaisons, les filtres et les sondes détaillées, utilisez le client stdio local. Validez votre adresse e-mail pour créer une clé gratuite avec 500 appels par jour et par compte.

```mermaid
flowchart LR
    A["Agent de Code IA<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp (local)<br/>stdio · JSON-RPC · 0 dépendance"]
    C["API Folkbench MCP<br/>folkbench.com/api/mcp"]
    D["10 Outils en Lecture Seule<br/>Rapport · Classements · Comparaison · Prix · Sondes · Recherche"]

    A -- "stdio local (nom d’outil et arguments seuls)" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "résultats sourcés avec date et version d’archive" --> A
```

- **Aucune dépendance tierce :** Exécute `src/server.ts` directement sur Node.js 22.18+ / 24 LTS — ni `npm install`, ni étape de compilation.
- **Strictement en lecture seule :** Interroge uniquement les archives publiées par Folkbench — **ne relaie jamais d’inférence, ne modifie aucune route et ne déclenche aucun nouveau test**.
- **Isolation des clés :** Ne demande qu’une clé MCP Folkbench ; les clés API de vos fournisseurs de modèles restent dans votre client local.

<a id="comparison"></a>

## Exemple concret : une consigne, une comparaison vérifiée et le calcul de coût

> Utilise Folkbench pour comparer GPT-6.3 Astra chez Modelflare et FluxLane. J’ai besoin de 100 revues de code, chacune avec 100 000 jetons en entrée et 20 000 en sortie. Quel groupe était le plus stable, et de combien le coût total diffère-t-il ?

Votre agent récupère automatiquement la même fenêtre de mesure et effectue le calcul :

**Exemple de réponse** · Dans les [mesures du 21 décembre 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **Modelflare dépasse FluxLane de 14,10 points de pourcentage en stabilité**, tandis que FluxLane affiche une disponibilité plus élevée. Aux tarifs de ce jour, 100 revues reviennent environ **0,06 CNY moins cher** chez Modelflare.

| Fournisseur et groupe | Échantillons | Disponibilité | Stabilité | Coût de 100 revues |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/fr/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-example-modelflare) · `openai-first-topup` | 157 | 98,09 % | 95,45 % | 15,94 CNY |
| [FluxLane](https://folkbench.com/fr/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100 % | 81,35 % | 16,00 CNY |

<details>
<summary>Voir les arguments d’outil, le calcul détaillé, les rangs publiés et les sondes</summary>

Les deux groupes de [GPT-6.3 Astra](https://folkbench.com/fr/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-example-model) partagent la même fenêtre de 24 heures : du 20 décembre à 13:00 au 21 décembre à 13:00 UTC. Tarifs en CNY par million de jetons :

| Rang | Fournisseur | Entrée | Sortie | Concordances / réponses comparables |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689/690 |
| 6 | FluxLane | 0,80 | 4,00 | Données indisponibles |

100 revues représentent 10 millions de jetons en entrée et 2 millions en sortie, calculés sur les tarifs non arrondis (hors remises de cache, nouvelles tentatives et frais annexes) :

- Modelflare : `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane : `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

La sonde directe Modelflare a tourné le 21 décembre à 00:15 UTC ; cette archive ne contient pas de sonde directe comparable pour ce groupe FluxLane.

- Instantané : `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Arguments reproductibles pour `compare_relays` (après 30 jours, vérifiez via le lien d’archive ci-dessus ; pour les dates récentes, appelez `list_snapshots`) :

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

### Autres consignes à confier à votre agent

| Objectif | À copier dans votre assistant | Outils appelés |
| :--- | :--- | :--- |
| Parcourir la couverture du jour | Liste les modèles Claude avec des routes mesurées dans le dernier rapport Folkbench. Laisse-moi en choisir un, puis compare la taille des échantillons, la disponibilité et la stabilité de chaque groupe à cette date. Indique la source. | `get_daily_digest` → `get_model_rankings` |
| Estimer le coût en jetons | Compare sur Folkbench les prix de GPT-6.3 Astra pour 100 000 jetons en entrée et 20 000 en sortie. Regroupe les estimations par devise et signale les prix manquants. | `get_prices` |
| Comparer la latence Gemini | Trouve avec Folkbench les modèles Gemini qui ont des mesures. Laisse-moi en choisir un, puis compare le délai jusqu’au premier jeton, la taille de l’échantillon et la fenêtre d’observation sur le classement actuel. Signale les données manquantes. | `get_daily_digest` → `get_model_rankings` |
| Consulter les sondes directes | Demande-moi le fournisseur, le modèle et le groupe. Récupère les sondes directes correspondantes sur Folkbench. Montre les concordances, les réponses comparables, les horodatages et les sources. Signale les preuves manquantes. | `get_integrity` |
| Chercher des études | Trouve les recherches Folkbench sur l’intensité de raisonnement. Donne la date, le résumé et le lien original de chaque article. | `search_content` |

<a id="quickstart"></a>

## Installation en 60 secondes

**[Télécharger le ZIP](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Créer une clé gratuite](https://folkbench.com/fr/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-keys#keys)**　|　Clients : [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. Récupérer le code et la clé MCP (sans `npm install`)

Nécessite **Node.js 22.18+ ou 24 LTS**. Clonez le dépôt (ou téléchargez et extrayez l’archive ZIP) :

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

Ensuite, [inscrivez-vous sur Folkbench](https://folkbench.com/register?lang=fr&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-register), vérifiez votre e-mail, créez une clé dans **Espace personnel → Clés d’accès** (affichée une seule fois) et exportez-la dans `FOLKBENCH_MCP_KEY` au sein de l’environnement qui lance votre client.

### 2. Connecter votre client

Remplacez le chemin d’exemple par le chemin absolu vers `folkbench-mcp/src/server.ts` (voir le [guide de configuration des clients](docs/clients.md#setup) pour Cursor et VS Code) :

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

**Codex** (`~/.codex/config.toml` · [Doc MCP Codex](https://developers.openai.com/codex/mcp/))

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. Redémarrer et vérifier

Redémarrez votre client, ouvrez une nouvelle conversation et essayez :

> « À partir du dernier rapport Folkbench, liste les modèles Claude qui ont des mesures, le nombre de fournisseurs pour chacun, la date d’archive et la source. »

<a id="tools"></a>

## 10 outils MCP intégrés en lecture seule

Une fois connecté, votre client découvre automatiquement les 10 outils et les invoque à la demande :

| Catégorie | Outil | Ce qu’il apporte à l’agent |
| :--- | :--- | :--- |
| **Rapport quotidien & instantanés** | `get_daily_digest` | Dernier rapport ou rapport daté : couverture des modèles, nouveaux relais et articles récents (jusqu’à 5 relais mesurés avec `model_id`). |
| | `list_snapshots` | Dates et versions d’archives publiées sur les 30 derniers jours calendaires (heure de Pékin). |
| **Modèles et fournisseurs** | `search_models` | Retrouve les identifiants exacts par nom ou alias en distinguant les versions. |
| | `find_relays` | Filtre les groupes mesurés selon la disponibilité, le délai avant le premier jeton, la sécurité ou le budget. Estime le coût à partir des volumes de jetons en entrée et en sortie. |
| **Classements & comparaison** | `get_model_rankings` | Groupes mesurés d’un modèle : échantillons, disponibilité, stabilité, latence et coût de session estimé. |
| | `compare_relays` | Comparaison côte à côte de 2 à 5 fournisseurs pour un modèle exact en conservant les rangs d’origine. |
| **Fournisseurs & tarifs** | `get_station` | Recherche par nom ou identifiant : modèles listés, groupes, sécurité des données et conditions de remboursement. |
| | `get_prices` | Prix de référence officiels et tarifs de groupe avec unité, devise et date. |
| **Sondes & recherche** | `get_integrity` | Sondes directes datées pour une station, un modèle, un protocole et un groupe précis. |
| | `search_content` | Avec `kind`, chaque page contient trois résultats au maximum, avec titre, résumé, date et lien vers le texte original. Choisissez la langue avec `locale` et le mot-clé avec `query`. Sans `kind`, la recherche couvre le blog et les études. |

<a id="skills"></a>

## 3 Agent Skills prêtes à l’emploi

En plus des outils MCP, ce dépôt inclut 3 compétences suivant la spécification Agent Skills, guidant votre agent pour aligner les dates, séparer les devises et citer proprement les sources.

**Installation en une commande :**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

Ou copiez n’importe quel dossier de compétence (y compris `SKILL.md`) dans votre client : [Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Compétence | Idéale pour | Exemple de consigne |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | Comparer les deux derniers rapports quotidiens pour repérer les variations de disponibilité | « Compare la couverture et la disponibilité des deux dernières dates publiées. » |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | Évaluer le compromis coût / stabilité pour votre volume quotidien de jetons | « Compare ces deux groupes pour 1 million de jetons en entrée et 200 000 en sortie par jour. » |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | Trouver et citer des articles, des études ou des brèves | « Résume en français les trois dernières brèves de Folkbench avec la date et le lien de chacune. » |

## Folkbench sur le web et FAQ

Vous préférez parcourir dans le navigateur ou tester un point d’accès que vous utilisez déjà ?

[Classements](https://folkbench.com/fr/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-rankings) · [Comparer les fournisseurs](https://folkbench.com/fr/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-compare) · [Vérification des modèles](https://folkbench.com/fr/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-arena) · [Test rapide](https://folkbench.com/fr/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-quick-test) · [Recherche](https://folkbench.com/fr/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-research)

<details>
<summary>Explorer l’annuaire web, les classements et la méthodologie</summary>

| Ce que vous voulez vérifier | Où regarder |
| :--- | :--- |
| Qui propose ce modèle ? | [Annuaire](https://folkbench.com/fr/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-stations) · [Comparer les relais](https://folkbench.com/fr/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-compare) |
| Les longues tâches tiennent-elles ? Au bout de combien de temps la réponse commence-t-elle ? | [Stabilité](https://folkbench.com/fr/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-stability) · [Latence](https://folkbench.com/fr/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-latency) |
| Combien peut coûter une session de code ? | [Coût de session](https://folkbench.com/fr/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-cost) |
| Comment Folkbench vérifie le comportement des modèles ? | [Vérification des modèles](https://folkbench.com/fr/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-arena) · [Méthodologie](https://folkbench.com/fr/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-methods) |
| Où relire les expériences ? | [Blog](https://folkbench.com/fr/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-blog) · [Recherche](https://folkbench.com/fr/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-research) · [Site de recherche](https://research.folkbench.com/) |

Lancez un [test rapide](https://folkbench.com/fr/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-quick-test) pour vérifier une route déjà utilisée — les visiteurs disposent de 2 essais par jour, et [l’inscription](https://folkbench.com/register?lang=fr&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-register) porte ce plafond à 5 par jour avec lecture de la liste des modèles de votre point d’accès (quota distinct du MCP).

</details>

<details>
<summary>FAQ et limites d’utilisation gratuites</summary>

**Faut-il simplement choisir le n° 1 du classement ?**
Vérifiez d’abord le modèle exact et le groupe tarifaire. Pour les longues boucles d’agent, privilégiez la stabilité et la taille des échantillons ; pour le chat interactif, regardez le délai jusqu’au premier jeton. Utilisez `compare_relays` pour aligner 2 à 5 fournisseurs à la même date et `get_prices` pour vérifier les tarifs actuels.

**Le serveur MCP peut-il prouver une substitution de modèle ?**
Il renvoie les sondes directes publiées pour un fournisseur, un modèle, un groupe et un protocole précis — une seule réponse ou un taux de concordance ne constitue pas une preuve définitive. Pour tester votre propre point d’accès, utilisez le test rapide du site et gardez les clés fournisseurs hors du chat.

**Est-ce le même rapport que sur Telegram ?**
Le groupe Telegram publie en rotation un modèle mis en avant à 10:00 et 18:00 (heure de Pékin). Le MCP lit l’[archive quotidienne](https://folkbench.com/data/v1/daily.json) à la demande pour n’importe quel modèle demandé. La publication a lieu à 20:30 heure de Pékin (l’archive précédente est conservée en cas de données inchangées ou d’échec — voir les [dates publiées](https://folkbench.com/data/v1/history.json)). Le MCP ne lit ni ne publie aucun message dans le groupe.

**Comment citer ou interpréter une comparaison ?**
Indiquez Folkbench, la date d’archive, la version de l’instantané et l’URL source. Les tableaux mesurés ne comprennent que des routes publiées avec disponibilité mesurée et au moins 3 échantillons ; les entrées uniquement au catalogue apparaissent séparément dans les tarifs. L’ordre publié peut inclure un placement commercial ou éditorial : vérifiez toujours le modèle, le groupe, la fenêtre, la devise et les unités (les champs manquants restent vides).

**Tarification et limites de requêtes**
La version initiale est gratuite et décomptée séparément des tests rapides web :
- Jusqu’à **3 clés actives** par compte vérifié, partageant **30 appels/min, 500 appels/jour et 3 appels simultanés** (réinitialisation quotidienne à minuit, heure de Pékin).
- La poignée de main et la découverte des outils sont gratuites ; les appels acceptés comptent même si l’exécution échoue.
- Le tableau de bord conserve 30 jours de métadonnées d’appel et ne stocke jamais les arguments ni les réponses.

</details>

### Communauté et licence

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Blog Folkbench](https://folkbench.com/fr/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-blog)

Un bug à signaler ? Ouvrez une issue en précisant la version du client, le modèle, la date d’archive et les étapes de reproduction (retirez au préalable toute clé ou donnée personnelle).

Le code source et les compétences sont sous licence [Apache-2.0](LICENSE) ; les instantanés publics sont disponibles sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Le nom, le logo, l’identité visuelle Folkbench et les ressources tierces restent réservés.

<p align="center"><b><a href="https://folkbench.com/fr/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=fr-footer">folkbench.com ↗</a></b></p>
