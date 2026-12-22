<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Relatórios diários, comparação de revendas e habilidades de agente">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/pt/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Patrocinadores](#sponsors) · [Folkbench MCP](#mcp) · [Começo rápido](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · **Português** · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench · Medições reais e preços de APIs de IA

Ao usar revendas e gateways de terceiros para Claude, GPT ou Gemini, até o mesmo modelo pode se comportar de forma bem diferente conforme o provedor ou grupo de cobrança — velocidade, estabilidade em tarefas longas e custo real variam bastante. O [Folkbench](https://folkbench.com/pt/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-home) mede todos os dias disponibilidade, latência, preços e consistência dos modelos. Você pode conferir os rankings no site, testar sua própria rota ou conectar o [Folkbench MCP](#mcp) para comparar provedores e fazer contas direto no seu assistente de código.

[Rankings](https://folkbench.com/pt/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-rankings) · [Comparar provedores](https://folkbench.com/pt/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-compare) · [Verificação de modelos](https://folkbench.com/pt/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-arena) · [Teste rápido](https://folkbench.com/pt/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-quick-test) · [Pesquisa](https://folkbench.com/pt/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-research)

<details>
<summary>Atalhos por objetivo: diretório, rankings, teste rápido e pesquisa</summary>

| O que você quer ver | Onde ir |
| :--- | :--- |
| Quais provedores têm o modelo exato que eu preciso? | [Diretório](https://folkbench.com/pt/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-stations) · [Comparar revendas](https://folkbench.com/pt/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-compare) |
| Tarefas longas seguram bem? Quão rápido sai o primeiro token? | [Estabilidade](https://folkbench.com/pt/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-stability) · [Latência](https://folkbench.com/pt/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-latency) |
| Quanto custa uma sessão real de programação? | [Custo da sessão](https://folkbench.com/pt/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-cost) |
| Como o Folkbench verifica degradação ou troca de modelo? | [Verificação de modelos](https://folkbench.com/pt/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-arena) · [Metodologia](https://folkbench.com/pt/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-methods) |
| Onde ler os experimentos e análises completos? | [Blog](https://folkbench.com/pt/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-blog) · [Pesquisa](https://folkbench.com/pt/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-research) · [Site de pesquisa](https://research.folkbench.com/) |

Quer testar uma rota que já está usando? Abra o [teste rápido](https://folkbench.com/pt/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-quick-test) no site: visitantes têm 2 testes por dia, e ao [se cadastrar e entrar](https://folkbench.com/register?lang=pt&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-register) o limite sobe para 5 por dia, além de listar os modelos expostos pelo seu endpoint (cota independente do MCP).

</details>

<a id="sponsors"></a>

## Patrocinadores

Estes provedores apoiam as medições diárias e a operação do Folkbench. Descrições e ofertas são fornecidas por cada patrocinador (confira as regras atuais no site deles; os links podem gerar comissão). Os espaços patrocinados são totalmente separados dos rankings medidos.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_pt"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_pt"><b>Modelflare</b></a> é um gateway de IA operado pela Havenbyte LLC (registrada nos EUA), reunindo mais de 80 modelos — incluindo GPT, Claude, Gemini, Grok e geração de imagem e vídeo — em uma só plataforma, aberto a parcerias e empresas no mundo todo.</p>
<p><b>Garantia de cache:</b> grupos selecionados de OpenAI (Price Priority, Stable e Premium) garantem taxas diárias de acerto de cache de 65%, 75% e 85%, respectivamente. Se o tráfego elegível ficar abaixo da meta, a diferença é creditada automaticamente no painel de uso após a liquidação.</p>
<p><b>Tarifas especiais:</b> uma recarga única de US$20 libera o grupo especial de GPT (0,015×) e uma de US$50 libera o de Claude (0,1×). Cadastrando-se por <a href="https://folkbench.com/go/modelflare?source=readme_pt">este link exclusivo</a> você recebe US$0,25 de crédito.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_pt"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_pt"><b>FluxLane</b></a><br>Gateway de API para desenvolvedores e equipes usando GPT, Claude, Gemini, DeepSeek e GLM, com roteamento por políticas, failover multirrota e relatórios de teste de modelos. Empresas e universidades na China podem solicitar contratos, notas e transferências. Tarifas a partir de 0,1× e US$2 de crédito de teste para novos usuários.</td>
</tr>
</table>

Quer patrocinar um espaço no README? Conheça o plano avançado em [Cadastre seu serviço](https://folkbench.com/pt/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-sponsors) (publicação após revisão).

<a id="mcp"></a>

## Folkbench MCP

Com o Folkbench conectado ao **Claude Code, Codex, Cursor ou VS Code**, você consulta medições diárias, compara provedores, calcula o custo do seu volume real de tokens ou busca estudos sem sair do chat — cada número vem acompanhado da data do arquivo e do link da fonte.

É um servidor MCP open source leve que roda localmente via stdio, sem dependências externas e **estritamente somente leitura**: ele apenas consulta dados públicos do Folkbench — nunca encaminha requisições de inferência, não altera rotas e não dispara novos testes. Basta uma chave do Folkbench MCP; suas API keys dos provedores continuam só no seu cliente local.

<a id="comparison"></a>

> Use o Folkbench para comparar o GPT-6.3 Astra na Modelflare e na FluxLane. Vou rodar 100 revisões de código com cerca de 100 mil tokens de entrada e 20 mil de saída cada — qual grupo foi mais estável e qual a diferença no custo total?

**Exemplo de resposta**: pelas [medições de 21 de dezembro de 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **a Modelflare teve 14,10 pontos percentuais a mais em estabilidade**, enquanto a FluxLane teve maior disponibilidade. Nos preços daquele dia, as 100 revisões ficam cerca de **0,06 CNY mais baratas** na Modelflare.

| Provedor e grupo | Amostras | Disponibilidade | Estabilidade | Custo (100 revisões) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/pt/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-example-modelflare) · `openai-first-topup` | 157 | 98,09% | 95,45% | 15,94 CNY |
| [FluxLane](https://folkbench.com/pt/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81,35% | 16,00 CNY |

<details>
<summary>Ver cálculo, posições publicadas e resultados das sondas</summary>

Ambos os grupos de [GPT-6.3 Astra](https://folkbench.com/pt/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-example-model) compartilham a mesma janela de 24 h: de 20 de dezembro às 13:00 até 21 de dezembro às 13:00 UTC. Tarifas em CNY por milhão de tokens:

| Posição | Provedor | Entrada | Saída | Concordâncias / comparáveis |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689 / 690 |
| 6 | FluxLane | 0,80 | 4,00 | Sem dados |

As 100 revisões somam 10 milhões de tokens de entrada e 2 milhões de saída, calculados com tarifas sem arredondamento (sem descontos de cache, retentativas ou taxas extras):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

A sonda direta da Modelflare foi medida em 21 de dezembro às 00:15 UTC; o arquivo não possui sonda direta comparável para esse grupo da FluxLane.

- Instantâneo: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Argumentos de `compare_relays` (após 30 dias, confira pelo JSON acima; para datas recentes, use `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

### Começo rápido

**[Baixar código](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Criar chave](https://folkbench.com/pt/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-keys#keys)**　|　Modelos por cliente: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **Gere uma chave MCP:** [cadastre-se no Folkbench](https://folkbench.com/register?lang=pt&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-register), confirme seu e-mail e crie uma chave em **Painel pessoal → Chaves de acesso** (ela aparece só uma vez, então guarde na hora).
2. **Baixe e configure a variável de ambiente:** é preciso Node.js 22.18+ (ou 24 LTS). Baixe e extraia o repositório — **sem `npm install` nem etapa de build**. Defina `FOLKBENCH_MCP_KEY` no ambiente que inicia seu cliente.
3. **Adicione ao seu cliente:** siga o [guia de configuração dos clientes](docs/clients.md#setup) e troque o caminho de exemplo pelo seu caminho absoluto local. No [Codex](https://developers.openai.com/codex/mcp/), basta adicionar ao `~/.codex/config.toml`:

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **Reinicie e teste:** abra um novo chat no cliente e pergunte:
   > "Consulte o relatório diário mais recente do Folkbench: quais modelos Claude têm medições reais, quantos provedores cada um tem, além da data e da fonte?"

### Perguntas prontas para testar

| Objetivo | Copie para o assistente |
| :--- | :--- |
| Ver o relatório diário | Veja no último relatório do Folkbench quais modelos Claude têm medições reais. Depois que eu escolher um, compare amostras, disponibilidade e estabilidade de cada grupo com o link da fonte. |
| Estimar custo de tokens | Puxe no Folkbench os preços de entrada e saída do GPT-6.3 Astra e estime 100 mil tokens de entrada + 20 mil de saída por chamada, agrupado por moeda (pule grupos sem preço). |
| Comparar latência do Gemini | Encontre modelos Gemini com medições no Folkbench e compare tempo até o primeiro token, número de amostras e janela de observação no ranking atual. |
| Checar sondas diretas | Consulte no Folkbench as sondas diretas de um provedor, modelo e grupo específicos — mostre concordâncias, total comparável, horário e avise se não houver registro. |
| Buscar estudos | Procure estudos do Folkbench sobre intensidade de raciocínio e traga data, principais achados e link original. |

<a id="tools"></a>

<details>
<summary>8 ferramentas integradas somente leitura</summary>

| Ferramenta | O que faz |
| :--- | :--- |
| `get_daily_digest` | Lê o relatório diário mais recente ou de uma data específica: cobertura, novas revendas e artigos (com `model_id`, retorna até 5 revendas medidas). |
| `get_station` | Consulta um provedor por nome ou slug: modelos listados, grupos, segurança de dados e política de reembolso. |
| `get_model_rankings` | Lista os grupos medidos de um modelo com amostras, disponibilidade, estabilidade, latência e custo estimado por sessão. |
| `compare_relays` | Compara de 2 a 5 provedores lado a lado para o mesmo modelo mantendo as posições originais. |
| `get_integrity` | Consulta sondas diretas datadas de um provedor, modelo, protocolo e grupo específicos. |
| `get_prices` | Contrasta preços oficiais de referência com cotações por grupo, incluindo unidade, moeda e data. |
| `list_snapshots` | Lista datas e versões publicadas nos últimos 30 dias corridos (horário de Pequim). |
| `search_content` | Pesquisa artigos do blog e estudos por palavra-chave e idioma, devolvendo resumos e links. |

</details>

<a id="skills"></a>

### 3 Agent Skills opcionais

Se quiser fluxos prontos para comparações diárias, contas de custo ou citações de estudos, basta copiar a pasta desejada (com o `SKILL.md` dentro) para o diretório de skills do cliente:

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md) — Compara os dois últimos relatórios diários para destacar oscilações de disponibilidade
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md) — Calcula a diferença de custo para seu volume diário (ex.: 1M entrada / 200k saída)
- [**folkbench-research**](skills/folkbench-research/SKILL.md) — Encontra e cita estudos do Folkbench sobre temas como intensidade de raciocínio

<details>
<summary>Perguntas frequentes e limites de uso</summary>

**Posso simplesmente escolher o #1 do ranking?**
Confira primeiro o modelo exato e o grupo de cobrança. Para tarefas longas de agentes, priorize estabilidade e tamanho de amostra; para uso interativo, olhe o tempo até o primeiro token. Use `compare_relays` para comparar de 2 a 5 provedores na mesma data e `get_prices` para conferir as tarifas.

**O servidor consegue provar troca ou degradação de modelo?**
Ele devolve sondas diretas publicadas para um provedor, modelo, grupo e protocolo específicos — uma resposta isolada ou taxa de concordância sozinha não comprova troca. Para testar seu próprio endpoint, use o teste rápido do site e mantenha suas chaves de API fora do chat.

**É o mesmo relatório postado no Telegram?**
O grupo no Telegram alterna modelos em destaque às 10:00 e 18:00 (horário de Pequim). O MCP consulta o [arquivo diário](https://folkbench.com/data/v1/daily.json) sob demanda para o modelo que você pedir. A publicação roda às 20:30 e mantém a versão anterior se nada mudar ou houver falha (veja as [datas publicadas](https://folkbench.com/data/v1/history.json)). O MCP nunca lê nem envia mensagens do grupo.

**Como interpretar e citar uma comparação?**
Informe Folkbench, data do arquivo, versão e URL da fonte. Comparações medidas exigem disponibilidade publicada e ao menos 3 amostras; entradas só de cotação aparecem separadamente nas buscas de preço. A ordem do ranking pode incluir posicionamento comercial ou editorial — verifique sempre modelo, grupo, janela e unidades; dados ausentes ficam em branco.

**Gratuidade e cotas**
A primeira versão é gratuita e tem contagem separada dos testes do site:
- Até **3 chaves ativas** por conta verificada, compartilhando **30 chamadas/min, 500/dia e 3 simultâneas** (reset à meia-noite, horário de Pequim).
- Handshake e listagem de ferramentas não consomem cota; chamadas aceitas contam mesmo se falharem.
- O painel guarda 30 dias de metadados, sem registrar parâmetros nem respostas.

</details>

### Comunidade e licença

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Blog do Folkbench](https://folkbench.com/pt/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-blog)

Encontrou um problema? Abra uma issue informando a versão do cliente, o modelo, a data do arquivo e como reproduzir (remova chaves e dados pessoais antes).

Código e skills sob [Apache-2.0](LICENSE); dados públicos sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nome, logotipo, identidade visual do Folkbench e materiais de terceiros permanecem reservados.

<p align="center"><b><a href="https://folkbench.com/pt/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=pt-footer">folkbench.com ↗</a></b></p>
