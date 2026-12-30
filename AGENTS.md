## 첫 접속과 화면 전환

- 로컬 링크를 전달하기 전에 해당 포트에서 정상 서버를 시작하고 Overview, Creator Scout, Plan, Growth Research를 미리 요청한다. 이전 빌드나 다른 프로젝트가 그 포트에서 응답하는지도 확인한다.
- 첫 HTML 응답부터 실제 탐색 메뉴와 요청한 화면의 본문을 렌더링한다. 핵심 데이터는 서버에서 먼저 읽고 브라우저가 전체 데이터를 다시 가져올 때까지 기다리게 하지 않는다. 별도 전체 화면 로더, 임시 메뉴, 가짜 데이터, 고정 지연을 넣지 않는다.
- 캐시·세션이 없는 첫 접속과 새로고침, 주요 화면 전환을 내장 브라우저에서 확인한다. 로딩·성공·실패 상태와 좁은 화면에서 오류 오버레이, 메뉴·레이아웃 깜빡임, 금지 라벨과 접힘 DOM을 확인한다.

- 홈 하단 리뷰 카드(`Reviews & user feedback`)는 첫 HTML에 완성된 상태로 들어간다(선언형 섀도 루트). 하이드레이션 뒤나 CSS 다운로드 뒤에 붙는 카드, 첫 페인트에서 비어 있는 카드 자리를 만들지 않는다. `components/reviews.tsx`의 선렌더 구조와 `app/layout.tsx`의 리뷰 CSS·폰트 preload를 유지한다. 공개 배포에서도 첫 HTML은 스켈레톤 껍데기가 아니라 실제 본문이어야 한다(`lib/initial-workspace.ts`의 `PUBLIC_VIEWER` 폴백).

## 사용자 화면의 내부 평가 정보

- 평가 근거, 확인 범위, 조사 범위, 근거 확인율, 신뢰도, 검증률, 평가 완료 및 이런 의미의 수치·라벨·카운트를 어떤 상태에서도 사용자 UI에 표시하지 않는다. 접힘 요소, 툴팁, 카드, 배지, 보조 문구에도 넣지 않는다.
- 실제 지원 적합도 점수와 구체적인 적합·부족 경험만 필요한 곳에 표시한다. 개인별 필수 조건은 확인된 상태에 맞춰 표시하고 내부 평가 차원, coverage, 출처와 불확실성 기록은 백엔드에 둔다.

## PLAN 헤더 규칙 (2026-12-25 — "성장 에이전트·성장 리서치 2개 탭 없앱니다")

- PLAN 페이지 우측 상단의 `성장 에이전트`(Growth Agents / Automation Agents) 버튼과 `성장 리서치`(Growth Research / Product Research) 링크를 두지 않는다. Plan 헤더에는 제목(`Plan` / `계획`)만 남긴다.
- 템플릿 `template/src/components/strategy-agent.tsx`에서 `st-header-actions` 블록을 제거해 신규 클론에 자동 적용된다. 클론을 다시 만들거나 헤더를 손볼 때 되살리지 않는다. 쓰지 않게 된 import(Link, Workflow, ArrowRight)도 함께 정리한다.
- 검증: `factory/verify.mjs` · `verify-pm.mjs` · `verify-pm-scout.mjs`(pm-factory, pm-factory-automation 포함) 체크 "Plan header has no Growth Agents / Growth Research buttons".
- 기존 클론 적용: 2026-12-25에 템플릿 + 클론 26개(6099, 6102~6130, 6300; 6097 원본 무수정) 반영, 배포된 git 연결 17개는 commit+push 후 라이브 확인.


## PM AI Agent 대화 스레드·답변 규칙 (2026-12-26 — 누적 스레드 + 모든 답변 흰색 박스 + 고른 선택지 풀어주기)

- `/plan/research` 우측 AI Agent는 하나의 누적 스레드다. 선택지(문제 A/B, 해결방안 A/B)나 입력 메시지를 보내면 검정 사용자 말풍선과 그에 대한 답이 **기존 대화 아래에 추가**된다. 이전 턴을 지우거나 교체하지 않는다(`setChat([])`·`startOver` 금지).
- **모든 답변은 흰색 박스(프레임) 안에 넣는다(2026-12-26 사용자 지시 — 같은 날의 "박스 없이" 규칙을 대체).** 첫 문제 발견 카드뿐 아니라 문제 선택·해결방안 선택·헤더 `Other problem`·자유 입력(`/api/pm-agent`) 답변까지 전부 기본 `<AiAnswer>`(framed + footer)로 렌더한다. `framed={false}` / `footer={false}`를 넘기지 않는다.
- **선택지를 고르면 그 선택지를 쉬운 말로 풀어주고 다음 선택으로 이끈다(2026-12-26).** 답변은 `해당 [A. 선택지 제목] 한 문제를 고르셨군요.` / `해당 [A. 제목] 한 해결 방법을 고르셨군요.`로 시작 → `해당 문제는 {summary}` 또는 `해당 방법은 이렇습니다.` → `•` 앞머리 기호 불릿(`why`/`rationale`을 문장 단위로 끊어 짧게) → 문제 선택 답변은 `approachQuestion`으로 다음 선택을 묻고, **해결방안 선택 답변은 질문을 멈추고 `완성했습니다.`(`Finished.`)로 끝낸다** — 불릿 3개(왼쪽 제품 기회에 「해결안 제목」 추가 / 가운데 실행 설계에 해결안·사용자 흐름·제품 기획 열어 둠 / 바꿀 내용은 아래 입력이나 다른 방법 선택) → OPTIONS 행(다른 해결방안 + "다른 문제점으로 설계해보기" `another`). 질문은 최대 2개(문제 → 해결방안) 뒤 완료. 영문도 같은 구조(`You picked the problem [A. …].`).
- 선택지 행은 제목 아래 한 줄 설명(`hint`)을 함께 보여줘 이해하고 고를 수 있게 한다(문제 선택지 = `summary`, 해결방안 = `approaches[].hint`, 없으면 `rationale` 첫 문장). `AiRelated.hint` → `.ui-ansc__follow-hint`.
- 자유 입력 답변도 같은 흰색 박스이며, `/api/pm-agent`에 `context`(고른 문제·해결방안)와 `history`(이전 턴, 최근 12개)를 함께 보내 대화가 이어지게 한다.
- 선택으로 만든 사용자 말풍선은 id 기반으로 렌더해 언어 전환 시 함께 번역된다(직접 입력한 말풍선은 입력 언어 그대로).
- 반영: 6125·6127 + `pm-factory-research/overlay`(`product-research.tsx`·`ai-answer.tsx`에 옵션 `hint`, `pm-agent-findings.json` approaches `hint`, `prompts/agent3.md`·`DISCOVERY-SPEC.md` 스키마), `verify-pm-research` 체크.

## Creator Scout 표 머리·페이지네이션 규칙 (2026-12-26 — "앞으로도 통일임")

- 전체 크리에이터 수는 페이지 제목 옆이 아니라 **표의 `Creator` 열 머리 옆**에 작게 붙인다(예: `Creator 112`). 페이지 제목은 그대로 `Creator Scout` / `Korea KOL`.
- 하단 페이지네이션은 **우측 하단 고정**(pager 우측 정렬)이고, 화살표 바로 옆에 **`현재 / 전체` 페이지**만 깔끔히 보여 준다(예: `‹ 1 / 9 ›`). `1–13 / 112` 같은 시작–끝·총계 표기는 쓰지 않는다(총계는 Creator 열 머리로 이동).
- 목록이 비어 있으면(결과 0건) 페이저를 그리지 않는다. 필터·검색으로 건수가 바뀌면 머리 숫자와 페이지 수가 함께 갱신된다.
- 공용 구현: `factory/scout-pager.mjs`(`applyScoutPager(root)` / `scoutPagerIssues(root)` — `src/components/ui.tsx` Pager, `src/components/table.tsx` DataTable 페이저, `src/components/kol-agent.tsx` Creator 헤더·페이저, `src/app/globals.css` `.pager`·`.pager-status`·`.kol-col-count`). `factory/prepare-template.mjs`가 `template/`에 자동 적용하므로 신규 클론은 자동으로 이 규칙을 따른다. 기존 클론: `node factory/scout-pager.mjs <클론> [--check]`. `factory/verify.mjs` 체크 "Creator header shows the total and the pager reads page / pages".
- 적용: 2026-12-26 Growth 클론 6126·6129·6130·6300 + `template`. Creator Scout가 없는 PM 클론(6125·6127·6128)은 대상 아님.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
