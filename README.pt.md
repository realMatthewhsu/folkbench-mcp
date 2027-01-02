<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · Relatórios diários, comparação de revendas e habilidades de agente">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/pt/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Patrocinadores](#sponsors) · [Teste sem fazer login](#remote) · [Como funciona](#mcp) · [Exemplo real](#comparison) · [Início rápido](#quickstart) · [10 Ferramentas MCP](#tools) · [Agent Skills](#skills)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · **Português** · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**Dê ao seu agente de programação medições ao vivo, preços e verificações de integridade de revendas de API.**

**[Teste sem fazer login](#remote)** · `https://folkbench.com/mcp` · [Cliente local com chave pessoal](#quickstart)

<a id="sponsors"></a>

## Patrocinadores

Estes provedores ajudam a financiar as medições diárias e a operação do Folkbench. As descrições e ofertas abaixo são fornecidas por cada patrocinador (confira as condições atuais nos sites deles; os links podem gerar comissão). Os espaços patrocinados são totalmente separados dos rankings medidos e dos dados do MCP.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_pt"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_pt"><b>Modelflare</b></a> é um gateway de IA operado pela Havenbyte LLC, empresa registrada nos Estados Unidos, oferecendo mais de 200 modelos — incluindo GPT, Claude, Gemini, Grok e modelos de imagem e vídeo — em uma só plataforma. Parcerias comerciais e consultas corporativas do mundo todo são bem-vindas. A Modelflare também pode emitir faturas.</p>
<p><b>Garantia de taxa de acerto de cache:</b> grupos selecionados de OpenAI nas categorias Price Priority, Stable e Premium garantem taxas diárias de acerto de cache de 65%, 75% ou 85%, conforme o grupo. Se solicitações elegíveis ficarem abaixo da meta, a Modelflare credita automaticamente a diferença no painel de uso após a liquidação.</p>
<p><b>Tarifas especiais:</b> uma única recarga de US$20 libera o grupo especial de GPT com multiplicador de 0,015×, e uma única recarga de US$50 libera o grupo especial de Claude com multiplicador de 0,1×. Cadastre-se por <a href="https://folkbench.com/go/modelflare?source=readme_pt">este link exclusivo</a> para receber US$0,25 de crédito inicial.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_pt"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_pt"><b>FluxLane</b></a><br>Gateway de API pensado para equipes que usam GPT, Claude, Gemini, DeepSeek e GLM, com roteamento por política, contingência multi-rota e relatórios de teste de modelos. Empresas e universidades na China podem solicitar contratos, notas fiscais e transferências. Os multiplicadores começam em 0,1×, com CN¥2 de crédito de teste para novos usuários.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_pt"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_pt"><b>CheapAI</b></a> oferece acesso simples e econômico a grandes modelos de linguagem via API. As recargas começam em 20 CNY, com várias formas de pagamento populares. É uma opção para quem programa com frequência, executa scripts em lote ou tem um orçamento limitado.</p>
<p>O <b>multiplicador dinâmico</b> se ajusta automaticamente à capacidade disponível no conjunto de contas em tempo real. Para o GPT, pode chegar a 0,06×. O objetivo é reduzir o custo por chamada e preservar a disponibilidade do serviço sempre que possível.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_pt"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_pt"><b>Modelpure</b></a> oferece a desenvolvedores e empresas do mundo todo mais de 200 modelos, entre eles 48 de linguagem como GPT, Claude, Gemini e DeepSeek, 71 de imagem como gpt-image, nano-banana, wan e seedream e 86 de vídeo como seedance, kling, wan e MiniMax. O amplo catálogo recebe novos modelos populares com frequência.</p>
<p><b>Ecossistema de agentes</b> · Há várias formas de conexão, incluindo uma CLI para integrar agentes com um clique. Conecte rapidamente mais de 60 agentes populares, como WorkBuddy, Doubao Work, Qwen Work, Codex e Claude Code, e analise o uso e o custo de cada um separadamente. Use modelos melhores nas ferramentas que você já conhece.</p>
<p><b>Garantia de cache</b> · Alguns grupos de GPT garantem uma taxa diária de acertos de cache de até 85% e compensam automaticamente a diferença quando a meta não é atingida.</p>
<p><b>Garantia de recarga</b> · Você pode solicitar o reembolso em até 24 horas sem precisar informar o motivo. Por tempo limitado, <a href="https://folkbench.com/go/modelpure?source=readme_pt">cadastre-se e receba US$ 0,25 em créditos</a>. Se um amigo se cadastrar pelo seu convite, cada um de vocês poderá receber um bônus de 8% do valor efetivamente pago.</p>
<p><b>Ofertas de modelos</b> · Uma única recarga de pelo menos US$ 20 libera o grupo Claude com multiplicador de 0,085× e uma de pelo menos US$ 50 libera o grupo GPT com multiplicador de 0,015×. O bônus por faixa de recarga chega a 15%. Recargas em criptomoedas rendem mais 3%, totalizando até 18%.</p>
</td>
</tr>
</table>

Interesse em patrocinar? Visite [Cadastre seu serviço](https://folkbench.com/pt/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-sponsors) para conhecer o plano avançado e os espaços de patrocínio no README (publicados após revisão).

<a id="remote"></a>

## Teste sem fazer login

Adicione um servidor MCP remoto ao seu cliente, selecione **Streamable HTTP** e cole a URL abaixo. Você não precisa instalar o Node.js nem usar uma chave.

```text
https://folkbench.com/mcp
```

> Consulte no Folkbench a disponibilidade medida e os preços do GPT-6.3 Astra. Inclua os links das fontes.

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · Obtenha os grupos medidos no ranking atual de disponibilidade, as amostras, os respectivos preços e as fontes em uma consulta. Informe a versão. Nomes ambíguos retornam apenas os modelos possíveis.
- `get_station` · Busque um provedor pelo nome ou identificador.
- `get_daily_digest` · Veja a cobertura e os modelos em destaque no arquivo público mais recente.
- `search_content` · `{"kind":"brief","locale":"pt"}` · Veja as últimas notícias rápidas. Em `kind`, use `blog` para artigos ou `research` para pesquisas.

As quatro ferramentas compartilham o limite de uma consulta a cada 60 minutos por endereço IPv4 ou rede IPv6 `/64`, com até três resultados. A conexão e a descoberta de ferramentas não consomem a cota. Consultas aceitas contam mesmo se falharem. Ao atingir o limite, aguarde o tempo indicado em `Retry-After`.

[Cliente local com chave pessoal →](#quickstart)

<a id="mcp"></a>

## Cliente local com chave pessoal

O Folkbench MCP é um **servidor Model Context Protocol (MCP)** local, leve e sem dependências externas (**10 ferramentas somente leitura**) acompanhado de **3 Agent Skills prontas para uso**, conectando **Claude Code, Codex, Cursor e VS Code** diretamente às medições diárias do [Folkbench](https://folkbench.com/pt/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-home). Faça uma pergunta no chat e o agente compara de 2 a 5 provedores na mesma janela, estima custos reais de tokens, consulta sondas diretas e cita a versão exata do instantâneo e a URL da fonte.

Para acessar o histórico, comparar, filtrar e consultar testes detalhados, use o cliente stdio local. Confirme seu e-mail e crie uma chave gratuita com 500 chamadas por dia por conta.

```mermaid
flowchart LR
    A["Agente de Programação<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp (local)<br/>stdio · JSON-RPC · 0 dependências"]
    C["API Folkbench MCP<br/>folkbench.com/api/mcp"]
    D["10 Ferramentas Somente Leitura<br/>Resumo · Rankings · Comparação · Preços · Sondas · Pesquisa"]

    A -- "stdio local (só nome da ferramenta e argumentos)" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "resultados com data do arquivo, versão e fonte" --> A
```

- **Zero dependências externas:** Executa `src/server.ts` diretamente no Node.js 22.18+ / 24 LTS — sem `npm install` e sem etapa de build.
- **Estritamente somente leitura:** Consulta apenas arquivos já publicados pelo Folkbench — **nunca encaminha inferência, troca suas rotas ou dispara testes novos**.
- **Isolamento de chaves:** Exige apenas uma chave MCP do Folkbench; as chaves de API dos seus provedores de modelo permanecem no cliente local.

<a id="comparison"></a>

## Exemplo real: um pedido, comparação verificada e cálculo de custo

> Use o Folkbench para comparar o GPT-6.3 Astra na Modelflare e na FluxLane. Preciso de 100 revisões de código, cada uma com 100.000 tokens de entrada e 20.000 de saída. Qual grupo foi mais estável e qual é a diferença no custo total?

Seu agente busca automaticamente a mesma janela de medição e faz a conta:

**Exemplo de resposta** · Nas [medições de 21 de dezembro de 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **a Modelflare ficou 14,10 pontos percentuais acima em estabilidade**, enquanto a FluxLane teve disponibilidade maior. Nos preços daquele dia, 100 revisões custariam cerca de **0,06 CNY a menos** na Modelflare.

| Provedor e grupo | Amostras | Disponibilidade | Estabilidade | Custo de 100 revisões |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/pt/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-example-modelflare) · `openai-first-topup` | 157 | 98,09% | 95,45% | 15,94 CNY |
| [FluxLane](https://folkbench.com/pt/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81,35% | 16,00 CNY |

<details>
<summary>Ver argumentos da ferramenta, cálculo, posições publicadas e sondas</summary>

Os dois grupos de [GPT-6.3 Astra](https://folkbench.com/pt/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-example-model) compartilham a mesma janela de 24 horas: de 20 de dezembro às 13:00 até 21 de dezembro às 13:00 UTC. Preços em CNY por milhão de tokens:

| Posição | Provedor | Entrada | Saída | Concordâncias / respostas comparáveis |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689/690 |
| 6 | FluxLane | 0,80 | 4,00 | Sem dados |

100 revisões somam 10 milhões de tokens de entrada e 2 milhões de saída, calculados sobre tarifas sem arredondar (excluindo descontos de cache, novas tentativas e taxas extras):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

A sonda direta da Modelflare rodou em 21 de dezembro às 00:15 UTC; este arquivo não tem sonda direta comparável para esse grupo da FluxLane.

- Instantâneo: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Argumentos reproduzíveis para `compare_relays` (após 30 dias, verifique pelo link do arquivo acima; para datas recentes, chame `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

### Outros pedidos para entregar ao seu agente

| Objetivo | Copie para o assistente | Ferramentas acionadas |
| :--- | :--- | :--- |
| Ver cobertura diária | Liste os modelos Claude com rotas medidas no relatório mais recente do Folkbench. Deixe eu escolher um e depois compare amostras, disponibilidade e estabilidade de cada grupo nessa data. Inclua a fonte. | `get_daily_digest` → `get_model_rankings` |
| Estimar custos de tokens | Compare no Folkbench os preços do GPT-6.3 Astra para 100.000 tokens de entrada e 20.000 de saída. Agrupe as estimativas por moeda e marque preços ausentes. | `get_prices` |
| Comparar latência Gemini | Use o Folkbench para achar modelos Gemini com medições. Deixe eu escolher um e depois compare o tempo até o primeiro token, o tamanho da amostra e a janela de observação no ranking atual. Marque dados ausentes. | `get_daily_digest` → `get_model_rankings` |
| Inspecionar sondas diretas | Pergunte o provedor, o modelo e o grupo. Busque as sondas diretas correspondentes no Folkbench. Mostre concordâncias, respostas comparáveis, horários e fontes. Marque evidências ausentes. | `get_integrity` |
| Buscar pesquisas | Encontre pesquisas do Folkbench sobre intensidade de raciocínio. Traga a data, o resumo e o link original de cada trabalho. | `search_content` |

<a id="quickstart"></a>

## Configuração em 60 segundos

**[Baixar ZIP](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Criar chave gratuita](https://folkbench.com/pt/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-keys#keys)**　|　Clientes: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. Obtenha o código e a chave MCP (sem `npm install`)

Requer **Node.js 22.18+ ou 24 LTS**. Clone o repositório (ou baixe e extraia o ZIP):

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

Em seguida, [cadastre-se no Folkbench](https://folkbench.com/register?lang=pt&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-register), confirme o e-mail, crie uma chave em **Painel pessoal → Chaves de acesso** (exibida apenas uma vez) e exporte-a como `FOLKBENCH_MCP_KEY` no ambiente que inicia o cliente.

### 2. Conecte seu cliente

Troque o caminho de exemplo pelo caminho absoluto até `folkbench-mcp/src/server.ts` (veja o [guia de configuração dos clientes](docs/clients.md#setup) para Cursor e VS Code):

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

**Codex** (`~/.codex/config.toml` · [Documentação MCP do Codex](https://developers.openai.com/codex/mcp/))

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. Reinicie e verifique

Reinicie seu cliente, abra um chat novo e teste:

> “Pelo relatório mais recente do Folkbench, liste os modelos Claude com medições, quantos provedores há em cada um, a data do arquivo e a fonte.”

<a id="tools"></a>

## 10 ferramentas MCP integradas somente leitura

Após conectado, seu cliente descobre automaticamente todas as 10 ferramentas e as aciona sob demanda:

| Categoria | Ferramenta | O que entrega ao agente |
| :--- | :--- | :--- |
| **Resumo diário e arquivos** | `get_daily_digest` | Relatório mais recente ou datado: cobertura de modelos, novas revendas e artigos recentes (com `model_id`, até 5 revendas medidas). |
| | `list_snapshots` | Datas e versões publicadas nos últimos 30 dias do calendário de Pequim. |
| **Modelos e provedores** | `search_models` | Localiza os IDs exatos por nome ou alias e separa as versões. |
| | `find_relays` | Filtra grupos medidos por disponibilidade, tempo até o primeiro token, segurança ou orçamento. Calcula o custo estimado com os volumes de tokens de entrada e saída. |
| **Rankings e comparação** | `get_model_rankings` | Grupos medidos de um modelo com amostras, disponibilidade, estabilidade, latência e custo estimado da sessão. |
| | `compare_relays` | Comparação lado a lado de 2 a 5 provedores para um modelo exato, mantendo as posições originais. |
| **Provedores e preços** | `get_station` | Busca por nome ou slug: modelos listados, grupos, segurança de dados e condições de reembolso. |
| | `get_prices` | Preços oficiais de referência junto às cotações de grupo, com unidade, moeda e data. |
| **Sondas e pesquisa** | `get_integrity` | Sondas diretas datadas para a mesma estação, modelo, protocolo e grupo. |
| | `search_content` | Escolha um `kind` para ver até três resultados por página com título, resumo, data e link original. Use `locale` para o idioma e `query` para a palavra-chave. Sem `kind`, a busca inclui o blog e as pesquisas. |

<a id="skills"></a>

## 3 Agent Skills prontas para uso

Além das ferramentas MCP, este repositório inclui 3 skills de fluxo de trabalho no padrão Agent Skills — ensinando seu agente a alinhar datas, separar moedas e citar fontes corretamente.

**Instalação em um comando:**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

Ou copie qualquer pasta de skill (incluindo `SKILL.md`) para o diretório do seu cliente: [Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Skill | Ideal para | Exemplo de pedido |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | Comparar os dois últimos relatórios diários e detectar variações de disponibilidade | “Compare cobertura e disponibilidade das duas últimas datas publicadas.” |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | Avaliar custo e estabilidade para seu volume diário de tokens | “Compare esses dois grupos para 1 milhão de tokens de entrada e 200 mil de saída por dia.” |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | Encontrar e citar artigos, pesquisas ou notícias rápidas | “Resuma em português as três notícias mais recentes do Folkbench com as datas e os links originais.” |

## Folkbench na web e FAQ

Prefere navegar no navegador ou testar um endpoint que você já usa?

[Rankings](https://folkbench.com/pt/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-rankings) · [Comparar provedores](https://folkbench.com/pt/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-compare) · [Verificação de modelos](https://folkbench.com/pt/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-arena) · [Teste rápido](https://folkbench.com/pt/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-quick-test) · [Pesquisa](https://folkbench.com/pt/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-research)

<details>
<summary>Explorar o diretório web, rankings e metodologia do Folkbench</summary>

| O que você quer verificar | Onde olhar |
| :--- | :--- |
| Quem oferece este modelo? | [Diretório](https://folkbench.com/pt/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-stations) · [Comparar revendas](https://folkbench.com/pt/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-compare) |
| Tarefas longas se sustentam? Em quanto tempo a resposta começa? | [Estabilidade](https://folkbench.com/pt/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-stability) · [Latência](https://folkbench.com/pt/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-latency) |
| Quanto pode custar uma sessão de programação? | [Custo da sessão](https://folkbench.com/pt/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-cost) |
| Como o Folkbench verifica o comportamento do modelo? | [Verificação de modelos](https://folkbench.com/pt/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-arena) · [Metodologia](https://folkbench.com/pt/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-methods) |
| Onde revisar os experimentos? | [Blog](https://folkbench.com/pt/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-blog) · [Pesquisa](https://folkbench.com/pt/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-research) · [Site de pesquisa](https://research.folkbench.com/) |

Use um [teste rápido](https://folkbench.com/pt/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-quick-test) para verificar uma rota que você já usa — visitantes têm 2 verificações por dia, e [ao se cadastrar](https://folkbench.com/register?lang=pt&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-register) o limite sobe para 5 por dia, além de permitir consultar a lista de modelos do seu próprio endpoint (cota separada do MCP).

</details>

<details>
<summary>Perguntas frequentes e limites gratuitos</summary>

**Devo escolher simplesmente o #1 do ranking?**
Confira primeiro o modelo exato e o grupo tarifário. Para tarefas longas de agentes, priorize estabilidade e número de amostras; para chat interativo, observe o tempo até o primeiro token. Use `compare_relays` para alinhar 2 a 5 provedores na mesma data e `get_prices` para conferir cotações atuais.

**O servidor MCP prova se uma revenda está trocando modelos?**
Ele retorna sondas diretas publicadas para um provedor, modelo, grupo e protocolo específicos — uma resposta isolada ou taxa de concordância não constitui prova definitiva. Para testar seu próprio endpoint, use o teste rápido do site e mantenha chaves de provedores fora do chat.

**Este é o mesmo relatório postado no Telegram?**
O grupo no Telegram alterna modelos em destaque às 10:00 e às 18:00 no horário de Pequim. O MCP consulta o [arquivo diário](https://folkbench.com/data/v1/daily.json) sob demanda para o modelo que você pedir. A publicação ocorre às 20:30 no horário de Pequim (mantendo o instantâneo anterior se nada mudar ou houver falha — veja as [datas publicadas](https://folkbench.com/data/v1/history.json)). O MCP não lê nem publica mensagens no grupo.

**Como citar ou interpretar uma comparação?**
Inclua Folkbench, data do arquivo, versão do instantâneo e URL da fonte. Tabelas medidas exigem disponibilidade publicada e pelo menos 3 amostras; entradas só de catálogo aparecem separadamente nas consultas de preço. A ordem publicada pode incluir posicionamento comercial ou editorial — verifique sempre modelo, grupo, janela de tempo, moeda e unidades (campos ausentes permanecem em branco).

**Preços e limites de uso**
A primeira versão é gratuita e contabilizada separadamente dos testes rápidos do site:
- Até **3 chaves ativas** por conta verificada, compartilhando **30 chamadas/min, 500 chamadas/dia e 3 chamadas simultâneas** (cota diária zerada à meia-noite no horário de Pequim).
- Handshakes e descoberta de ferramentas são gratuitos; chamadas aceitas consomem cota mesmo em caso de erro na execução.
- O painel guarda 30 dias de metadados das chamadas e nunca armazena argumentos nem respostas.

</details>

### Comunidade e licença

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Blog do Folkbench](https://folkbench.com/pt/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=pt-blog)

Encontrou um erro? Abra uma issue informando versão do cliente, modelo, data do arquivo e passos para reproduzir (remova chaves e dados pessoais antes).

Código-fonte e skills são licenciados sob [Apache-2.0](LICENSE); instantâneos públicos estão disponíveis sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nome, logotipo, identidade visual do Folkbench e ativos de terceiros permanecem reservados.

<p align="center"><b><a href="https://folkbench.com/pt/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=pt-footer">folkbench.com ↗</a></b></p>
