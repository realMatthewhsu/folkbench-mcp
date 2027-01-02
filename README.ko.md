<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · 일일 리포트, 중계 비교, 에이전트 스킬">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/ko/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[스폰서](#sponsors) · [로그인 없이 사용해 보기](#remote) · [동작 원리](#mcp) · [실전 예시](#comparison) · [60초 연결](#quickstart) · [10개 도구](#tools) · [Agent Skills](#skills)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · **한국어** · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**AI 코딩 에이전트에 실시간 API 중계 실측·가격·프로브 조회 기능을 연결하세요.**

**[로그인 없이 사용해 보기](#remote)** · `https://folkbench.com/mcp` · [개인 키를 사용하는 로컬 클라이언트](#quickstart)

<a id="sponsors"></a>

## 스폰서

아래 스폰서들이 Folkbench의 일상 측정과 운영을 지원합니다. 소개와 혜택은 각 제공자가 직접 전달한 내용이며 최신 조건은 해당 사이트에서 확인해 주세요(일부 링크에는 수수료가 포함될 수 있습니다). 스폰서 영역은 실측 순위 및 MCP 반환 데이터와 완전히 분리되어 운영됩니다.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_ko"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_ko"><b>Modelflare</b></a>는 미국 등록 법인 Havenbyte LLC가 운영하는 AI 게이트웨이로, GPT·Claude·Gemini·Grok과 이미지·동영상 생성 모델을 포함해 200개 이상의 모델을 단일 플랫폼에서 제공합니다. 글로벌 파트너십과 기업 문의를 환영합니다. 인보이스 발급도 가능합니다.</p>
<p><b>캐시 적중률 보장</b>: 일부 OpenAI Price Priority·Stable·Premium 그룹은 그룹별로 일일 65%·75%·85% 캐시 적중률을 보장합니다. 조건을 충족한 요청이 목표치에 미달하면 차액이 크레딧으로 자동 보전되며, 정산 후 사용량 대시보드에서 확인할 수 있습니다.</p>
<p><b>특별 요금</b>: 단일 US$20 충전 시 0.015× GPT 특별 그룹, US$50 충전 시 0.1× Claude 특별 그룹이 열립니다. <a href="https://folkbench.com/go/modelflare?source=readme_ko">전용 링크</a>로 가입하면 US$0.25 체험 크레딧을 받을 수 있습니다.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_ko"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_ko"><b>FluxLane</b></a><br>GPT·Claude·Gemini·DeepSeek·GLM을 쓰는 개발자와 팀을 위한 AI API 게이트웨이입니다. 정책 라우팅, 다중 경로 장애 전환, 모델 검사 보고서를 제공하며, 중국 기업과 대학은 계약·청구서·계좌 이체도 요청할 수 있습니다. 최저 0.1× 배수, 신규 가입 시 CN¥2 체험 크레딧 제공.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_ko"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_ko"><b>CheapAI</b></a>는 저렴한 비용으로 쉽게 시작할 수 있는 대규모 언어 모델 API 중계 서비스입니다. 20위안부터 충전할 수 있고 널리 쓰이는 결제 수단을 여러 가지 지원합니다. 코드를 자주 작성하거나 스크립트를 일괄 실행하는 개발자, 예산이 한정된 개발자에게 적합합니다.</p>
<p><b>동적 요금 배율</b>은 계정 풀의 가용 용량에 따라 실시간으로 자동 조정됩니다. GPT 요금 배율은 최저 0.06배까지 내려갈 수 있으며, 서비스 가용성을 최대한 유지하면서 호출 비용을 낮추는 것이 목표입니다.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_ko"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_ko"><b>Modelpure</b></a>는 전 세계 개발자와 기업에 200개 이상의 모델을 제공합니다. GPT, Claude, Gemini, DeepSeek 등 언어 모델 48종, gpt-image, nano-banana, wan, seedream 등 이미지 모델 71종, seedance, kling, wan, MiniMax 등 동영상 모델 86종을 폭넓게 지원하며 인기 모델을 꾸준히 추가합니다.</p>
<p><b>에이전트 생태계</b> · 클릭 한 번으로 에이전트를 연결하는 CLI 등 다양한 연동 방식을 제공합니다. WorkBuddy, Doubao Work, Qwen Work, Codex, Claude Code 등 주요 에이전트 60개 이상을 빠르게 연결하고 에이전트별 사용량과 비용을 따로 분석할 수 있습니다. 익숙한 도구에서 더 나은 모델을 사용할 수 있습니다.</p>
<p><b>캐시 보장</b> · 지정된 GPT 그룹은 최대 85%의 일일 캐시 적중률을 보장하며 미달분을 자동으로 보상합니다.</p>
<p><b>충전 보장</b> · 24시간 이내에는 사유를 밝히지 않아도 환불을 신청할 수 있습니다. 기간 한정으로 <a href="https://folkbench.com/go/modelpure?source=readme_ko">가입 즉시 US$0.25 크레딧을 지급합니다</a>. 초대한 친구가 가입하면 두 사람 모두 실결제 금액의 8%에 해당하는 보너스 크레딧을 받을 수 있습니다.</p>
<p><b>모델 특별 혜택</b> · 한 번에 US$20 이상 충전하면 0.085배 요율의 Claude 그룹을, US$50 이상 충전하면 0.015배 요율의 GPT 그룹을 이용할 수 있습니다. 충전 금액에 따라 최대 15%의 보너스를 지급하며 암호화폐로 충전하면 3%를 더해 최대 18%를 지급합니다.</p>
</td>
</tr>
</table>

스폰서 등록에 관심이 있다면 [서비스 등록](https://folkbench.com/ko/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-sponsors)에서 상위 플랜 및 README 스폰서 구좌를 확인해 보세요(검토 후 게재).

<a id="remote"></a>

## 로그인 없이 사용해 보기

클라이언트에 원격 MCP 서버를 추가하고 **Streamable HTTP**를 선택한 뒤 아래 URL을 붙여 넣으세요. Node.js 설치나 키 입력은 필요 없습니다.

```text
https://folkbench.com/mcp
```

> Folkbench에서 GPT-6.3 Astra의 실측 가용률과 가격을 확인하고 출처 링크를 알려 줘.

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · 현재 가용률 순위의 실측 그룹, 표본 수, 해당 그룹의 가격과 출처를 한 번에 확인합니다. 버전까지 입력하세요. 모델이 불분명하면 후보만 표시됩니다.
- `get_station` · 이름이나 식별자로 제공자 정보를 검색합니다.
- `get_daily_digest` · 최신 공개 아카이브의 측정 범위와 주요 모델을 확인합니다.
- `search_content` · `{"kind":"brief","locale":"ko"}` · 최신 속보를 확인합니다. 블로그 글은 `kind`를 `blog`로, 연구 논문은 `research`로 바꾸세요.

네 도구는 IPv4 주소 또는 IPv6 `/64` 대역당 60분에 1회로 조회 한도를 공유합니다. 결과는 최대 3개입니다. 연결과 도구 목록 조회는 무료이며 접수된 조회는 실패해도 횟수에 포함됩니다. 한도에 도달하면 `Retry-After`에 표시된 시간만큼 기다리세요.

[개인 키를 사용하는 로컬 클라이언트 →](#quickstart)

<a id="mcp"></a>

## 개인 키를 사용하는 로컬 클라이언트

Folkbench MCP는 가볍고 외부 의존성이 없는 로컬 **Model Context Protocol (MCP) 서버**(읽기 전용 도구 **10종**)와 바로 쓸 수 있는 **Agent Skills 3종**을 제공합니다. **Claude Code, Codex, Cursor, VS Code**를 [Folkbench](https://folkbench.com/ko/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-home) 일일 실측 데이터에 직접 연결해, 대화창에서 질문 한 줄로 2~5개 중계 비교, 토큰 사용량 기반 총비용 계산, 직접 프로브 확인과 출처 인용까지 자동으로 끝낼 수 있습니다.

기록 조회, 비교, 필터링, 상세 검사에는 로컬 stdio 클라이언트를 사용하세요. 이메일 인증 후 무료 키를 발급받으면 계정당 하루 500회 호출할 수 있습니다.

```mermaid
flowchart LR
    A["AI 코딩 에이전트<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp (로컬)<br/>stdio · JSON-RPC · 의존성 없음"]
    C["Folkbench MCP API<br/>folkbench.com/api/mcp"]
    D["읽기 전용 도구 10종<br/>일일 리포트 · 순위 · 비교 · 단가 · 프로브 · 연구"]

    A -- "로컬 stdio (도구 이름과 인자만 전송)" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "날짜·스냅샷 버전·출처가 포함된 구조화 결과" --> A
```

- **외부 의존성 없음**: Node.js 22.18+ / 24 LTS로 `src/server.ts`를 바로 실행(`npm install`·빌드 불필요).
- **완전한 읽기 전용**: 공개된 Folkbench 데이터만 조회하며, **추론 프록시·경로 변경·신규 테스트 실행을 하지 않습니다**.
- **키 격리**: Folkbench MCP 키만 있으면 되며, 모델 제공자 API 키는 로컬 클라이언트에 그대로 유지됩니다.

<a id="comparison"></a>

## 실전 예시: 한 문장으로 비교와 비용 계산까지

> Folkbench로 Modelflare랑 FluxLane의 GPT-6.3 Astra 비교해 줘. 코드 리뷰 100회 돌릴 건데 매번 입력 10만, 출력 2만 토큰 정도야. 어느 쪽이 더 안정적이고 총비용은 얼마나 차이 나?

에이전트가 같은 측정 구간의 데이터를 불러와 자동으로 계산합니다:

**응답 예시**: [2026년 12월 21일 실측 아카이브](https://folkbench.com/data/v1/daily/2026-12-21.json) 기준 **안정성은 Modelflare가 14.10%p 높고**, 가용률은 FluxLane이 더 높았습니다. 당일 단가로 100회를 돌리면 총비용은 Modelflare가 약 **0.06위안** 저렴합니다.

| 제공자와 그룹 | 표본 수 | 가용률 | 안정성 | 100회 예상 비용 |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/ko/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-example-modelflare) · `openai-first-topup` | 157 | 98.09% | 95.45% | 15.94위안 |
| [FluxLane](https://folkbench.com/ko/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81.35% | 16.00위안 |

<details>
<summary>호출 인자, 계산 내역, 공개 순위 및 프로브 기록 보기</summary>

두 [GPT-6.3 Astra](https://folkbench.com/ko/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-example-model) 그룹 모두 동일한 24시간 구간(12월 20일 13:00 ~ 21일 13:00 UTC)에서 측정되었습니다. 단가는 100만 토큰당 위안 기준입니다.

| 순위 | 제공자 | 입력 | 출력 | 프로브 일치 / 비교 가능 |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0.7968 | 3.984 | 689 / 690 |
| 6 | FluxLane | 0.80 | 4.00 | 기록 없음 |

100회 기준 총 입력 1,000만·출력 200만 토큰이며, 반올림 전 원단가로 계산했습니다(캐시 할인·재시도·추가 수수료 제외).

- Modelflare: `10 × 0.7968 + 2 × 3.984 = 15.936위안`
- FluxLane: `10 × 0.80 + 2 × 4.00 = 16.00위안`

Modelflare 직접 프로브는 12월 21일 00:15 UTC에 측정되었으며, 이 아카이브에는 해당 FluxLane 그룹의 비교 가능한 직접 프로브 기록이 없습니다.

- 스냅샷 버전: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- 재현용 `compare_relays` 인자(30일 이후에는 위 아카이브 JSON으로 확인하고, 최근 날짜는 `list_snapshots`로 조회):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

### 이런 질문도 바로 맡겨 보세요

| 상황 | 어시스턴트에 그대로 입력 | 자동 호출되는 도구 |
| :--- | :--- | :--- |
| 일일 리포트 훑기 | Folkbench 최신 리포트에서 실측 데이터가 있는 Claude 모델 목록 보여 줘. 내가 하나 고르면 그 날짜 기준으로 그룹별 표본 수, 가용률, 안정성 비교해 줘. | `get_daily_digest` → `get_model_rankings` |
| 비용 계산 | Folkbench에서 GPT-6.3 Astra 그룹별 입력·출력 단가 확인해서 10만 입력 + 2만 출력 기준으로 통화별 비용 계산해 줘. 가격 없는 건 빼고. | `get_prices` |
| Gemini 응답 속도 | Folkbench에서 실측값이 있는 Gemini 모델 찾아서 현재 순위 기준으로 첫 토큰 지연 시간, 표본 수, 측정 구간 비교해 줘. | `get_daily_digest` → `get_model_rankings` |
| 직결 프로브 확인 | Folkbench에서 특정 제공자·모델·그룹의 직접 프로브 기록 찾아서 일치 횟수, 표본 수, 최근 측정 시각 알려 줘. 기록 없으면 없다고 해 줘. | `get_integrity` |
| 연구 리포트 검색 | 추론 강도(Reasoning Effort)에 관한 Folkbench 연구 찾아서 날짜, 핵심 요약, 원문 링크 정리해 줘. | `search_content` |

<a id="quickstart"></a>

## 60초 연결 가이드

**[ZIP 다운로드](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [무료 키 만들기](https://folkbench.com/ko/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-keys#keys)**　｜　클라이언트별 템플릿: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. 소스 받기 & MCP 키 발급 (`npm install` 불필요)

**Node.js 22.18+ 또는 24 LTS**가 필요합니다. 저장소를 클론하거나 ZIP 압축을 푸세요:

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

[Folkbench에 가입](https://folkbench.com/register?lang=ko&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-register)해 이메일을 인증하고 **개인 대시보드 → 액세스 키**에서 키를 만든 뒤(최초 1회만 표시) 환경 변수 `FOLKBENCH_MCP_KEY`에 저장합니다.

### 2. 클라이언트에 연결

아래 경로를 로컬의 `folkbench-mcp/src/server.ts` 절대 경로로 바꾸세요(Cursor·VS Code는 [클라이언트 설정 안내](docs/clients.md#setup) 참고):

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

**Codex** (`~/.codex/config.toml` · [Codex MCP 문서](https://developers.openai.com/codex/mcp/))

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. 재시작 후 확인

클라이언트를 재시작하고 새 대화에서 바로 물어보세요:

> "Folkbench 최신 일일 리포트에서 실측 데이터가 있는 Claude 모델이 뭐가 있는지, 모델별 제공자 수랑 아카이브 날짜·출처까지 알려 줘."

<a id="tools"></a>

## 읽기 전용 MCP 도구 10종

연결되면 클라이언트가 아래 10개 도구를 자동 탐색해 질문에 맞게 조합 호출합니다:

| 분류 | 도구 | 에이전트에 제공하는 기능 |
| :--- | :--- | :--- |
| **일일 리포트·스냅샷** | `get_daily_digest` | 최신 또는 지정 날짜의 일일 리포트(모델 커버리지, 신규 중계, 최신 글; `model_id` 지정 시 최대 5곳 실측 반환). |
| | `list_snapshots` | 최근 30일(베이징 시간) 내 공개된 아카이브 날짜와 스냅샷 버전 조회. |
| **모델 및 제공자 검색** | `search_models` | 이름이나 별칭으로 버전별 정확한 모델 ID를 찾습니다. |
| | `find_relays` | 가용률, 첫 토큰까지의 시간, 보안 등급, 예산에 따라 실측 그룹을 필터링합니다. 입력 및 출력 토큰 수로 비용을 추정합니다. |
| **순위·비교** | `get_model_rankings` | 특정 모델의 실측 그룹, 표본 수, 가용률, 안정성, 지연, 예상 세션 비용 조회. |
| | `compare_relays` | 동일 모델에 대해 2~5개 제공자를 원래 순위를 유지한 채 나란히 비교. |
| **제공자·가격** | `get_station` | 이름 또는 슬러그로 제공자의 지원 모델, 그룹, 데이터 보안 등급, 환불 조건 조회. |
| | `get_prices` | 공식 기준가와 그룹별 단가를 단위·통화·기록일과 함께 비교. |
| **프로브·연구** | `get_integrity` | 특정 제공자·모델·프로토콜·그룹의 직접 프로브 일치 기록과 측정 시각 조회. |
| | `search_content` | `kind`를 지정하면 페이지마다 최대 3건의 제목, 요약, 날짜, 원문 링크를 제공합니다. `locale`로 언어를, `query`로 검색어를 지정합니다. `kind`를 생략하면 블로그와 연구 논문을 함께 검색합니다. |

<a id="skills"></a>

## 바로 쓰는 Agent Skills 3종

MCP 도구와 함께 날짜 기준 통일, 통화 분리, 출처 인용 규칙이 담긴 3가지 Agent Skills를 제공합니다.

**한 줄 설치:**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

또는 원하는 폴더(`SKILL.md` 포함)를 클라이언트 스킬 디렉터리에 직접 복사할 수 있습니다: [Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Skill | 활용 분야 | 예시 프롬프트 |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | 최근 두 일일 리포트 비교 및 가용률 변동 감지 | "최근 두 일일 리포트를 비교해서 가용률 변화가 큰 그룹을 뽑아 줘." |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | 일일 토큰 사용량 기준 두 그룹 비용·안정성 비교 | "하루 입력 100만·출력 20만 토큰이면 이 두 그룹 비용 차이가 얼마야?" |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | 블로그 글, 연구 논문, 속보 검색 및 인용 | “Folkbench의 최신 속보 3건을 한국어로 요약하고 날짜와 원문 링크를 알려 줘.” |

## Folkbench 웹 바로가기 & FAQ

브라우저에서 순위를 둘러보거나 사용 중인 엔드포인트를 직접 테스트할 수도 있습니다:

[순위](https://folkbench.com/ko/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-rankings) · [제공자 비교](https://folkbench.com/ko/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-compare) · [모델 점검](https://folkbench.com/ko/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-arena) · [빠른 테스트](https://folkbench.com/ko/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-quick-test) · [연구](https://folkbench.com/ko/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-research)

<details>
<summary>목적별 웹 페이지: 디렉터리, 안정성·지연·비용 순위, 평가 방법</summary>

| 궁금한 점 | 바로가기 |
| :--- | :--- |
| 내가 쓰는 모델을 어디서 제공하나? | [디렉터리](https://folkbench.com/ko/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-stations) · [중계 비교](https://folkbench.com/ko/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-compare) |
| 긴 에이전트 작업도 잘 버티나? 첫 토큰 속도는? | [안정성](https://folkbench.com/ko/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-stability) · [지연](https://folkbench.com/ko/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-latency) |
| 코딩 세션 한 번에 얼마쯤 나오나? | [세션 비용](https://folkbench.com/ko/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-cost) |
| 모델 품질 저하나 바꿔치기를 어떻게 확인하나? | [모델 점검](https://folkbench.com/ko/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-arena) · [평가 방법](https://folkbench.com/ko/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-methods) |
| 심층 실험과 데이터 분석은 어디서 보나? | [블로그](https://folkbench.com/ko/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-blog) · [연구](https://folkbench.com/ko/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-research) · [연구 사이트](https://research.folkbench.com/) |

이미 쓰고 있는 엔드포인트는 [빠른 테스트](https://folkbench.com/ko/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-quick-test)로 바로 점검할 수 있습니다(비로그인 하루 2회, [가입·로그인](https://folkbench.com/register?lang=ko&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-register) 시 하루 5회 및 모델 목록 조회; MCP와 별도 한도).

</details>

<details>
<summary>자주 묻는 질문과 무료 사용 한도</summary>

**순위 1위가 내 작업에도 제일 잘 맞나요?**
먼저 정확한 모델과 그룹을 확인하세요. 긴 에이전트 작업은 안정성과 표본 수를, 대화형 작업은 첫 토큰 지연 시간을 우선 보는 편이 좋습니다. `compare_relays`로 같은 날짜에 2~5개 제공자를 비교하고 `get_prices`로 단가를 확인하세요.

**모델 바꿔치기나 품질 저하를 확정할 수 있나요?**
이 서버는 특정 제공자·모델·그룹·프로토콜의 공개된 직접 프로브 기록을 가져올 뿐, 단일 응답이나 일치율만으로 바꿔치기를 단정할 수는 없습니다. 본인 엔드포인트 점검은 웹사이트 빠른 테스트를 이용하고, 제공자 API 키는 채팅에 넣지 마세요.

**텔레그램 리포트와 같은 내용인가요?**
텔레그램 그룹은 베이징 시간 10:00과 18:00에 모델을 번갈아 올리고, MCP는 [일일 아카이브](https://folkbench.com/data/v1/daily.json)에서 원하는 모델을 필요할 때 조회합니다. 아카이브는 매일 20:30에 갱신을 시도하며 변경이 없거나 실패하면 이전 버전이 유지됩니다([공개 날짜 목록](https://folkbench.com/data/v1/history.json)). 그룹 메시지를 읽거나 보내지 않습니다.

**비교 결과를 인용할 때 주의할 점은?**
Folkbench, 아카이브 날짜, 버전, 출처 URL을 함께 표기해 주세요. 실측 비교에는 공개된 가용률과 최소 3개 이상의 표본이 필요하며, 가격만 등록된 항목은 가격 조회에서 별도로 표시됩니다. 공개 순위에는 제휴·편집 배치가 반영될 수 있으니 그룹별 측정 구간과 단위를 확인하고, 결측값은 비워 두세요.

**요금과 호출 한도**
첫 버전은 무료이며 웹 빠른 테스트와 별도로 집계됩니다.
- 이메일 인증 계정당 활성 키 **최대 3개**, 공유 한도 **분당 30회 · 일 500회 · 동시 3회**(베이징 시간 자정 초기화).
- 핸드셰이크와 도구 목록 조회는 무료이며, 접수된 도구 호출은 실패해도 1회로 집계됩니다.
- 대시보드는 30일간 호출 메타데이터만 보관하며 쿼리 인자와 응답 본문은 저장하지 않습니다.

</details>

### 커뮤니티와 라이선스

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Folkbench 블로그](https://folkbench.com/ko/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=ko-blog)

버그나 이슈를 제보할 때는 클라이언트 버전, 모델, 아카이브 날짜, 재현 단계를 함께 적어 주시고 개인정보와 키는 반드시 제거해 주세요.

코드와 스킬은 [Apache-2.0](LICENSE), 공개 스냅샷 데이터는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 라이선스를 따릅니다. Folkbench 이름·로고·브랜드 그래픽 및 제3자 자료는 별도 권리가 유보됩니다.

<p align="center"><b><a href="https://folkbench.com/ko/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=ko-footer">folkbench.com ↗</a></b></p>
