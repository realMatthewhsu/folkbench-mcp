<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Rapports quotidiens, comparaison de relais et compétences d’agent">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/fr/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Sponsors](#sponsors) · [Folkbench MCP](#mcp) · [Démarrage](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Français** · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench · Mesures réelles et prix des relais d’API IA

Avec les relais d’API tiers pour Claude, GPT ou Gemini, un même modèle peut se comporter très différemment selon le fournisseur ou la grille tarifaire : réactivité, stabilité sur les tâches longues et coût réel varient fortement. [Folkbench](https://folkbench.com/fr/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-home) mesure chaque jour la disponibilité, la latence, les tarifs et la cohérence des modèles. Consultez les classements en ligne, testez votre propre endpoint ou branchez [Folkbench MCP](#mcp) pour comparer les routes et chiffrer vos coûts directement dans votre assistant de code.

[Classements](https://folkbench.com/fr/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-rankings) · [Comparer les fournisseurs](https://folkbench.com/fr/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-compare) · [Vérification des modèles](https://folkbench.com/fr/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-arena) · [Test rapide](https://folkbench.com/fr/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-quick-test) · [Recherche](https://folkbench.com/fr/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-research)

<details>
<summary>Accès directs : annuaire, classements, test rapide et recherche</summary>

| Ce que vous cherchez | Par où commencer |
| :--- | :--- |
| Quels fournisseurs proposent exactement mon modèle ? | [Annuaire](https://folkbench.com/fr/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-stations) · [Comparer les relais](https://folkbench.com/fr/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-compare) |
| Les tâches longues tiennent-elles ? Quel temps au premier jeton ? | [Stabilité](https://folkbench.com/fr/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-stability) · [Latence](https://folkbench.com/fr/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-latency) |
| Combien coûte réellement une session de code ? | [Coût de session](https://folkbench.com/fr/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-cost) |
| Comment Folkbench repère-t-il les dégradations de modèle ? | [Vérification des modèles](https://folkbench.com/fr/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-arena) · [Méthodologie](https://folkbench.com/fr/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-methods) |
| Où consulter les analyses et comptes rendus d’expériences ? | [Blog](https://folkbench.com/fr/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-blog) · [Recherche](https://folkbench.com/fr/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-research) · [Site de recherche](https://research.folkbench.com/) |

Pour vérifier un endpoint que vous utilisez déjà, lancez un [test rapide](https://folkbench.com/fr/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-quick-test) : 2 essais par jour sans compte, ou 5 par jour après [inscription et connexion](https://folkbench.com/register?lang=fr&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-register), avec lecture de la liste des modèles exposés par votre endpoint (quota indépendant de MCP).

</details>

<a id="sponsors"></a>

## Sponsors

Ces fournisseurs financent les mesures quotidiennes et l’exploitation de Folkbench. Les présentations et offres proviennent directement de chaque sponsor (vérifiez leurs conditions en vigueur sur leur site ; les liens peuvent inclure une commission). Les emplacements sponsorisés sont strictement séparés des classements mesurés.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_fr"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_fr"><b>Modelflare</b></a> est une passerelle d’IA exploitée par Havenbyte LLC (société enregistrée aux États-Unis), donnant accès à plus de 80 modèles — GPT, Claude, Gemini, Grok, image et vidéo — sur une seule plateforme, ouverte aux partenariats et entreprises du monde entier.</p>
<p><b>Garantie de cache :</b> certains groupes OpenAI (Price Priority, Stable, Premium) garantissent des taux quotidiens de succès du cache de 65 %, 75 % et 85 % respectivement. Si le trafic éligible reste sous l’objectif, la différence est créditée automatiquement dans votre tableau d’utilisation après règlement.</p>
<p><b>Tarifs spéciaux :</b> un rechargement unique de 20 US$ débloque le groupe spécial GPT (coefficient 0,015×) et 50 US$ le groupe spécial Claude (0,1×). En vous inscrivant via <a href="https://folkbench.com/go/modelflare?source=readme_fr">ce lien exclusif</a>, vous recevez 0,25 US$ de crédit.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_fr"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_fr"><b>FluxLane</b></a><br>Passerelle API conçue pour les équipes utilisant GPT, Claude, Gemini, DeepSeek et GLM, avec routage par règles, bascule multi-routes et rapports d’évaluation. Les entreprises et universités en Chine peuvent demander contrats, factures et virements. Coefficients dès 0,1× et 2 US$ de crédit d’essai pour les nouveaux comptes.</td>
</tr>
</table>

Vous souhaitez sponsoriser le README ? Consultez le forfait avancé sur [Enregistrez votre service](https://folkbench.com/fr/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-sponsors) (publication après validation).

<a id="mcp"></a>

## Folkbench MCP

Branchez Folkbench à **Claude Code, Codex, Cursor ou VS Code** pour interroger les mesures quotidiennes, comparer des fournisseurs, estimer votre facture sur un volume de jetons précis ou chercher des études sans quitter le chat — chaque chiffre est accompagné de sa date d’archive et de son lien source.

C’est un serveur MCP open source léger qui tourne en local sur stdio, sans dépendance tierce et **strictement en lecture seule** : il consulte uniquement les données publiques de Folkbench — il ne relaie aucune requête d’inférence, ne modifie aucune route et ne déclenche aucun nouveau test. Une clé Folkbench MCP suffit ; vos clés API de modèles restent dans votre client local.

<a id="comparison"></a>

> Compare avec Folkbench GPT-6.3 Astra chez Modelflare et FluxLane. Je prévois 100 revues de code d’environ 100 000 jetons en entrée et 20 000 en sortie chacune — quel groupe a été le plus stable et quel est l’écart sur le coût total ?

**Exemple de réponse** : d’après les [mesures du 21 décembre 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **Modelflare devance FluxLane de 14,10 points en stabilité**, tandis que FluxLane affiche une disponibilité supérieure. Aux tarifs du jour, les 100 revues reviennent environ **0,06 CNY moins cher** chez Modelflare.

| Fournisseur et groupe | Échantillons | Disponibilité | Stabilité | Coût (100 revues) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/fr/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-example-modelflare) · `openai-first-topup` | 157 | 98,09 % | 95,45 % | 15,94 CNY |
| [FluxLane](https://folkbench.com/fr/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100 % | 81,35 % | 16,00 CNY |

<details>
<summary>Voir le détail du calcul, les rangs publiés et les sondes</summary>

Les deux groupes [GPT-6.3 Astra](https://folkbench.com/fr/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-example-model) partagent la même fenêtre de 24 h : du 20 décembre 13:00 au 21 décembre 13:00 UTC. Tarifs en CNY par million de jetons :

| Rang | Fournisseur | Entrée | Sortie | Concordances / comparables |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689 / 690 |
| 6 | FluxLane | 0,80 | 4,00 | Aucune donnée |

Les 100 revues représentent 10 M de jetons en entrée et 2 M en sortie, calculés sur les tarifs non arrondis (hors remises de cache, nouvelles tentatives et frais annexes) :

- Modelflare : `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane : `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

La sonde directe Modelflare a été réalisée le 21 décembre à 00:15 UTC ; l’archive ne contient pas de sonde directe comparable pour ce groupe FluxLane.

- Instantané : `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Arguments pour `compare_relays` (après 30 jours, vérifiez via le JSON ci-dessus ; pour les dates récentes, utilisez `list_snapshots`) :

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

### Démarrage

**[Télécharger le code](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Créer une clé](https://folkbench.com/fr/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-keys#keys)**　|　Modèles par client : [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **Créez une clé MCP :** [inscrivez-vous sur Folkbench](https://folkbench.com/register?lang=fr&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-register), validez votre e-mail et générez une clé dans **Espace personnel → Clés d’accès** (affichée une seule fois, pensez à la sauvegarder tout de suite).
2. **Téléchargez et exportez la variable :** Node.js 22.18+ (ou 24 LTS) est requis. Décompressez simplement le dépôt — **aucun `npm install` ni build nécessaire**. Définissez `FOLKBENCH_MCP_KEY` dans l’environnement qui lance votre client.
3. **Ajoutez la configuration :** suivez le [guide des clients](docs/clients.md#setup) en remplaçant le chemin par votre chemin absolu local. Pour [Codex](https://developers.openai.com/codex/mcp/), ajoutez ce bloc dans `~/.codex/config.toml` :

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **Redémarrez et testez :** ouvrez une nouvelle conversation et demandez :
   > « Regarde le dernier rapport quotidien Folkbench : quels modèles Claude ont des mesures réelles, combien de fournisseurs sont couverts pour chacun, avec la date d’archive et la source ? »

### Exemples de questions au quotidien

| Cas d’usage | À copier dans l’assistant |
| :--- | :--- |
| Parcourir le rapport du jour | Regarde dans le dernier rapport Folkbench les modèles Claude avec des mesures réelles. Une fois que j’en choisis un, compare échantillons, disponibilité et stabilité de chaque groupe avec la source. |
| Estimer un budget jetons | Récupère sur Folkbench les tarifs entrée/sortie de GPT-6.3 Astra pour 100 000 jetons en entrée et 20 000 en sortie, regroupés par devise (ignore les groupes sans tarif). |
| Comparer la latence Gemini | Trouve sur Folkbench les modèles Gemini mesurés, puis compare le délai au premier jeton, la taille d’échantillon et la fenêtre d’observation sur le classement actuel. |
| Consulter les sondes directes | Vérifie sur Folkbench les sondes directes pour un fournisseur, un modèle et un groupe donnés : concordances, échantillons, horodatage, et dis-moi s’il n’y a aucune donnée. |
| Chercher des études | Recherche les études Folkbench sur l’intensité de raisonnement et donne-moi la date, les conclusions clés et le lien original. |

<a id="tools"></a>

<details>
<summary>8 outils intégrés en lecture seule</summary>

| Outil | Ce qu’il fait |
| :--- | :--- |
| `get_daily_digest` | Lit le rapport quotidien le plus récent ou daté : couverture, nouveaux relais et articles (jusqu’à 5 relais mesurés avec `model_id`). |
| `get_station` | Recherche un fournisseur par nom ou slug : modèles listés, groupes, sécurité des données et remboursements. |
| `get_model_rankings` | Retourne les groupes mesurés d’un modèle avec échantillons, disponibilité, stabilité, latence et coût estimé par session. |
| `compare_relays` | Compare 2 à 5 fournisseurs côte à côte sur un même modèle en conservant les rangs d’origine. |
| `get_integrity` | Lit les sondes directes datées pour un fournisseur, un modèle, un protocole et un groupe donnés. |
| `get_prices` | Compare les prix officiels de référence aux tarifs par groupe avec unité, devise et date. |
| `list_snapshots` | Liste les dates et versions publiées sur les 30 derniers jours calendaires (heure de Pékin). |
| `search_content` | Recherche articles de blog et études par mot-clé et langue, avec résumés et liens sources. |

</details>

<a id="skills"></a>

### 3 Agent Skills facultatifs

Pour automatiser vos comparaisons quotidiennes, estimations de coûts ou recherches d’études, copiez simplement les dossiers voulus (avec `SKILL.md`) dans le répertoire skills de votre client :

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md) — Compare les deux derniers rapports quotidiens pour repérer les variations de disponibilité
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md) — Chiffre l’écart quotidien selon votre volume (ex. 1 M entrée / 200 k sortie par jour)
- [**folkbench-research**](skills/folkbench-research/SKILL.md) — Trouve et cite les études Folkbench sur des sujets comme l’intensité de raisonnement

<details>
<summary>FAQ et quotas d’utilisation</summary>

**Le numéro 1 du classement est-il forcément le meilleur pour moi ?**
Vérifiez d’abord le modèle exact et le groupe tarifaire. Pour les agents sur tâches longues, privilégiez la stabilité et le nombre d’échantillons ; pour le chat interactif, le délai au premier jeton. Utilisez `compare_relays` pour comparer 2 à 5 fournisseurs à la même date et `get_prices` pour vérifier les tarifs.

**Le serveur peut-il prouver une substitution ou dégradation de modèle ?**
Il renvoie les sondes directes publiées pour un fournisseur, un modèle, un groupe et un protocole précis : une seule réponse ou un taux de concordance ne suffit pas comme preuve formelle. Pour tester votre propre endpoint, utilisez le test rapide du site sans coller vos clés API dans le chat.

**Est-ce le même rapport que sur Telegram ?**
Le groupe Telegram alterne un modèle mis en avant à 10:00 et 18:00 (heure de Pékin). MCP lit l’[archive quotidienne](https://folkbench.com/data/v1/daily.json) à la demande pour le modèle de votre choix. La publication tourne à 20:30 et conserve la version précédente s’il n’y a aucun changement ou en cas d’échec (voir les [dates publiées](https://folkbench.com/data/v1/history.json)). MCP ne lit ni ne publie de messages sur le groupe.

**Comment lire et citer une comparaison ?**
Mentionnez Folkbench, la date d’archive, la version et l’URL source. Les comparaisons mesurées ne retiennent que les routes publiées avec disponibilité mesurée et au moins 3 échantillons ; les offres uniquement tarifaires apparaissent séparément lors des recherches de prix. L’ordre affiché peut inclure des placements commerciaux ou éditoriaux : vérifiez toujours modèle, groupe, fenêtre et unités ; les champs manquants restent vides.

**Gratuité et limites**
La première version est gratuite et comptée à part des tests du site :
- Jusqu’à **3 clés actives** par compte vérifié, partageant **30 appels/min, 500/jour et 3 appels simultanés** (remise à zéro à minuit, heure de Pékin).
- La négociation initiale et la découverte des outils sont gratuites ; tout appel d’outil accepté est compté, même en cas d’échec.
- Le tableau de bord garde 30 jours de métadonnées d’appel, sans enregistrer ni arguments ni réponses.

</details>

### Communauté et licence

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Blog Folkbench](https://folkbench.com/fr/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=fr-blog)

Un souci ? Ouvrez une issue avec la version du client, le modèle, la date d’archive et les étapes pour reproduire (pensez à retirer toute clé ou donnée personnelle).

Code et skills sous licence [Apache-2.0](LICENSE) ; données publiques sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Le nom, le logo, l’identité visuelle Folkbench et les contenus tiers restent réservés.

<p align="center"><b><a href="https://folkbench.com/fr/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=fr-footer">folkbench.com ↗</a></b></p>
