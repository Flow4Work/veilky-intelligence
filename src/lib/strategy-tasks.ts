export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview Veilky on Windows",
    "ko": "Veilky 윈도우 앱 체험",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Install the Windows app and finish one practice session.",
      "Note where the flow from signup to first answer slows down."
    ],
    "stepsKo": [
      "윈도우 앱을 설치하고 모의 면접을 한 번 진행",
      "가입부터 첫 답변까지 흐름이 느린 지점을 메모"
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "roadmap-board",
    "phase": 0,
    "start": 1,
    "end": 7,
    "kind": "planning",
    "en": "Stand up the roadmap board",
    "ko": "로드맵 보드 만들기",
    "channels": [
      "docs",
      "slack",
      "github"
    ],
    "steps": [
      "List every priority as a dated task with one owner.",
      "Add a release column so features move from scoped to shipped."
    ],
    "stepsKo": [
      "우선순위를 담당자·날짜가 있는 태스크로 정리",
      "스코프·개발·배포 상태를 한 보드에서 추적"
    ],
    "status": "planned",
    "done": false,
    "repeatEvery": 7
  },
  {
    "id": "funnel-instrument",
    "phase": 0,
    "start": 5,
    "end": 12,
    "kind": "analytics",
    "en": "Instrument the signup funnel",
    "ko": "가입 퍼널 계측 세팅",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Track landing, signup, download and paid in PostHog.",
      "Propose a self-hosted project so the no third-party tracking promise holds."
    ],
    "stepsKo": [
      "랜딩·가입·다운로드·결제 단계를 PostHog 이벤트로 기록",
      "제3자 분석 없음 원칙과 충돌 없게 자체 호스팅을 제안"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "release-checklist",
    "phase": 0,
    "start": 2,
    "end": 6,
    "kind": "documentation",
    "en": "Write the release checklist",
    "ko": "릴리스 체크리스트 작성",
    "channels": [
      "docs",
      "github"
    ],
    "steps": [
      "Draft spec, QA and privacy checks for every release.",
      "Keep it short enough that a small team will actually use it."
    ],
    "stepsKo": [
      "릴리스마다 스펙·QA·개인정보 점검 항목을 정의",
      "작은 팀도 실제로 쓰는 짧은 체크리스트로 유지"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "roadmap-board"
    ]
  },
  {
    "id": "model-usage-map",
    "phase": 0,
    "start": 5,
    "end": 12,
    "kind": "research",
    "en": "Map model usage and costs",
    "ko": "모델 사용량·비용 파악",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "List each LLM call, its model and cost in the app.",
      "Flag calls that run on the user's own OpenAI key versus Veilky's."
    ],
    "stepsKo": [
      "앱 안의 LLM 호출·모델·비용을 한 장에 정리",
      "사용자 키와 회사 키로 나뉘는 호출을 구분해 표시"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "async-cadence",
    "phase": 0,
    "start": 2,
    "end": 5,
    "kind": "planning",
    "en": "Set a weekly async status",
    "ko": "주간 비동기 현황 공유",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Send a written status each Monday with risks and blockers.",
      "Keep it to five lines: shipped, next, blocked, needs a decision."
    ],
    "stepsKo": [
      "매주 월요일 리스크·블로커를 담은 서면 현황 공유",
      "배포·예정·막힌 일·결정 필요 사항 다섯 줄로 작성"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "roadmap-board"
    ],
    "repeatEvery": 7
  },
  {
    "id": "privacy-review",
    "phase": 0,
    "start": 9,
    "end": 16,
    "kind": "documentation",
    "en": "Add a privacy check to specs",
    "ko": "스펙에 개인정보 점검 추가",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Ask what leaves the device before a feature is approved.",
      "Confirm the answer matches what the privacy policy promises."
    ],
    "stepsKo": [
      "기능 승인 전 기기 밖으로 나가는 데이터를 확인",
      "그 답이 개인정보 처리방침 문구와 맞는지 대조"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "release-checklist",
      "model-usage-map"
    ]
  },
  {
    "id": "competitor-benchmark",
    "phase": 1,
    "start": 8,
    "end": 19,
    "kind": "research",
    "en": "Benchmark live interview copilots",
    "ko": "경쟁 인터뷰 코파일럿 조사",
    "channels": [
      "docs"
    ],
    "steps": [
      "Compare five copilots on price, platform and privacy.",
      "Log where the weekly plan and own-key model win or lose."
    ],
    "stepsKo": [
      "경쟁사 5곳을 가격·플랫폼·개인정보·체험 기준으로 비교",
      "주간 요금제와 사용자 키 방식이 유리한 지점 기록"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ],
    "repeatEvery": 30
  },
  {
    "id": "keyword-clusters",
    "phase": 1,
    "start": 10,
    "end": 22,
    "kind": "research",
    "en": "Group target search keywords",
    "ko": "타깃 검색어 묶음 정리",
    "channels": [
      "searchconsole",
      "docs"
    ],
    "steps": [
      "Group copilot and mock interview queries by intent.",
      "Mark which resource pages already answer each group."
    ],
    "stepsKo": [
      "코파일럿·모의면접 검색어를 의도별로 묶기",
      "리소스 페이지 7개가 이미 다루는 주제 표시"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "competitor-benchmark"
    ]
  },
  {
    "id": "demo-video",
    "phase": 1,
    "start": 20,
    "end": 30,
    "kind": "video",
    "en": "Record a two minute product demo",
    "ko": "2분 데모 영상 제작",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Show one mock interview from setup to a saved answer.",
      "Keep it on the Windows app and the always-on-top view."
    ],
    "stepsKo": [
      "준비부터 답변 저장까지 모의 면접 한 번을 시연",
      "윈도우 앱과 항상 위에 뜨는 화면 중심으로 구성"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "seo-titles",
    "phase": 1,
    "start": 15,
    "end": 26,
    "kind": "growth",
    "en": "Rewrite page titles for search",
    "ko": "검색용 페이지 제목 다듬기",
    "channels": [
      "searchconsole"
    ],
    "steps": [
      "Rewrite titles and descriptions on seven resource pages.",
      "Lead each title with the query it should answer."
    ],
    "stepsKo": [
      "리소스 페이지 7개 제목·설명을 검색 의도에 맞게 수정",
      "각 페이지가 답해야 할 검색어를 제목 앞에 배치"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "keyword-clusters"
    ]
  },
  {
    "id": "ai-referral-tracking",
    "phase": 1,
    "start": 20,
    "end": 32,
    "kind": "analytics",
    "en": "Track visits from AI assistants",
    "ko": "AI 검색 유입 추적",
    "channels": [
      "analytics",
      "searchconsole"
    ],
    "steps": [
      "Tag referrals from ChatGPT, Claude and Perplexity.",
      "Separate them from organic search and direct traffic."
    ],
    "stepsKo": [
      "ChatGPT·클로드·퍼플렉시티 유입을 분석에서 따로 집계",
      "검색·직접 유입과 구분해 주 단위로 추적"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-instrument"
    ]
  },
  {
    "id": "community-seed",
    "phase": 1,
    "start": 24,
    "end": 45,
    "kind": "seeding",
    "en": "Share prep notes in communities",
    "ko": "커뮤니티에 준비 노트 공유",
    "channels": [
      "reddit",
      "x"
    ],
    "steps": [
      "Post one honest practice thread a week on Reddit.",
      "Answer questions first, mention Veilky only when it fits."
    ],
    "stepsKo": [
      "레딧에 솔직한 면접 준비 글을 매주 1건 게시",
      "질문에 먼저 답하고 필요할 때만 Veilky 언급"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "keyword-clusters"
    ],
    "repeatEvery": 7
  },
  {
    "id": "weekly-growth-review",
    "phase": 3,
    "start": 12,
    "end": 90,
    "kind": "monitoring",
    "en": "Run a weekly growth review",
    "ko": "주간 성과 리뷰 운영",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Review visits, activation and blockers every Friday.",
      "Pick one experiment to start and one to stop each week."
    ],
    "stepsKo": [
      "매주 금요일 방문·활성화·블로커를 점검",
      "매주 실험 하나는 시작하고 하나는 정리"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-instrument"
    ],
    "repeatEvery": 7
  },
  {
    "id": "signup-first-session",
    "phase": 2,
    "start": 36,
    "end": 52,
    "kind": "testing",
    "en": "Test signup to first session",
    "ko": "가입 후 첫 세션 테스트",
    "channels": [
      "product"
    ],
    "steps": [
      "Walk signup, download and first session as a new user.",
      "Fix any step that takes more than two minutes to understand."
    ],
    "stepsKo": [
      "신규 사용자로 가입·다운로드·첫 세션을 직접 따라가기",
      "2분 안에 이해되지 않는 단계를 찾아 개선 요청"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-instrument"
    ]
  },
  {
    "id": "pricing-test",
    "phase": 2,
    "start": 30,
    "end": 50,
    "kind": "experiment",
    "en": "Test the weekly plan message",
    "ko": "주간 요금제 문구 실험",
    "channels": [
      "analytics"
    ],
    "steps": [
      "A/B test a weekly plan headline on the pricing page.",
      "Run two weeks or until each variant gets 200 visitors."
    ],
    "stepsKo": [
      "가격 페이지에서 주간 요금제 헤드라인 A/B 테스트",
      "각 안이 200명 방문할 때까지 2주간 운영"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-instrument",
      "competitor-benchmark"
    ],
    "repeatEvery": 7
  },
  {
    "id": "onboarding-emails",
    "phase": 2,
    "start": 34,
    "end": 55,
    "kind": "conversion",
    "en": "Send a three step onboarding email",
    "ko": "3단계 온보딩 이메일 발송",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Email new signups three short tips to run a first session.",
      "Show interview setup, the notes feature and saved answers."
    ],
    "stepsKo": [
      "가입자에게 첫 세션을 위한 짧은 팁 3가지를 발송",
      "면접 준비 설정, 노트 기능, 답변 저장을 차례로 안내"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-instrument"
    ]
  },
  {
    "id": "billing-dropoff",
    "phase": 2,
    "start": 45,
    "end": 62,
    "kind": "conversion",
    "en": "Find where checkout drops off",
    "ko": "결제 이탈 구간 찾기",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Measure drop-off between plan choice and paid in Stripe.",
      "Check whether the bring-your-own-key step confuses buyers."
    ],
    "stepsKo": [
      "요금제 선택부터 Stripe 결제 완료까지 이탈 측정",
      "사용자 API 키 입력 단계가 구매를 막는지 확인"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pricing-test",
      "signup-first-session"
    ]
  },
  {
    "id": "roadmap-replan",
    "phase": 3,
    "start": 55,
    "end": 70,
    "kind": "planning",
    "en": "Re-plan the next quarter roadmap",
    "ko": "다음 분기 로드맵 다시 짜기",
    "channels": [
      "docs",
      "github"
    ],
    "steps": [
      "Cut or reorder features using usage and cost data.",
      "Publish new milestones and one release plan per feature."
    ],
    "stepsKo": [
      "사용 데이터와 모델 비용을 근거로 기능 우선순위 조정",
      "새 마일스톤과 기능별 릴리스 계획을 공유"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "roadmap-board",
      "model-usage-map"
    ],
    "repeatEvery": 30
  },
  {
    "id": "ai-visibility-check",
    "phase": 3,
    "start": 60,
    "end": 85,
    "kind": "monitoring",
    "en": "Check how AI assistants describe Veilky",
    "ko": "AI 도우미의 Veilky 언급 점검",
    "channels": [
      "chatgpt",
      "claude"
    ],
    "steps": [
      "Ask ChatGPT, Claude and Perplexity for copilot picks.",
      "Record whether Veilky appears and which sources are cited."
    ],
    "stepsKo": [
      "ChatGPT·클로드·퍼플렉시티에 코파일럿 추천을 질문",
      "Veilky 언급 여부와 인용 출처를 기록"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ai-referral-tracking"
    ],
    "repeatEvery": 30
  }
];

const roadmapVersion = "20261230-veilky-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'veilky-growth-strategy-v1';
    const revisionKey = 'veilky-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Day one with the product: install Veilky for Windows, load your own notes and run one mock interview so every later task is grounded in the real flow. The posting sells a product that helps people explain answers under pressure, so the new hire should feel that pressure first.",
    "briefKo": "첫날에는 Veilky 윈도우 앱을 설치해 노트를 넣고 모의 면접을 한 번 진행합니다. 이후 모든 과제를 실제 사용 흐름에 맞춰 판단하기 위한 출발점입니다.",
    "kpi": "One finished practice session and a short note on the signup to answer flow",
    "kpiKo": "모의 면접 1회 완료와 가입→답변 흐름 메모 1장",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "roadmap-board": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting asks for one place where product priorities become clear tasks, milestones and release plans. Set up a single board, keep it lightweight and make it the team's source of truth.",
    "briefKo": "공고의 첫 번째 책무는 제품 우선순위를 명확한 태스크·마일스톤·릴리스 계획으로 바꾸는 일입니다. 가벼운 보드 하나를 만들어 팀의 기준으로 삼습니다.",
    "kpi": "Every active priority has an owner, a date and a release milestone",
    "kpiKo": "모든 진행 우선순위에 담당자·날짜·릴리스 마일스톤 표기",
    "gate": "Board shared with leadership and engineers",
    "gateKo": "리더십·엔지니어가 같은 보드를 봄",
    "url": "/plan"
  },
  "funnel-instrument": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The roadmap cannot be judged on outcomes without event tracking. Turn the measurement plan into live events for landing, signup, Windows download, first session and paid. Veilky's homepage promises no third-party analytics tracking, so propose a self-hosted PostHog project rather than a third-party snippet.",
    "briefKo": "결과로 로드맵을 판단하려면 이벤트 계측이 먼저입니다. 측정 설계안을 랜딩·가입·윈도우 다운로드·첫 세션·결제 이벤트로 구현합니다. 홈페이지가 제3자 분석 추적이 없다고 밝히므로 자체 호스팅 PostHog를 제안합니다.",
    "kpi": "Funnel events firing for landing, signup, download, first session and paid",
    "kpiKo": "랜딩·가입·다운로드·첫 세션·결제 이벤트 수집 확인",
    "gate": "Events visible in PostHog for one full week",
    "gateKo": "PostHog에서 이벤트가 1주일치 정상 수집",
    "url": "/"
  },
  "release-checklist": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The role owns clear specs and release plans without heavy process overhead. One lightweight checklist keeps scope, model use, privacy and QA consistent before anything ships.",
    "briefKo": "공고는 무거운 프로세스 없이 명확한 스펙과 릴리스 계획을 요구합니다. 짧은 체크리스트 하나로 배포 전 스펙·모델 사용·개인정보·QA를 일관되게 확인합니다.",
    "kpi": "Checklist attached to every release for the rest of the quarter",
    "kpiKo": "분기 내 모든 릴리스에 체크리스트 적용",
    "gate": "Used in at least one shipped release",
    "gateKo": "실제 릴리스 1건에 적용 확인",
    "url": "/plan"
  },
  "model-usage-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every Veilky plan uses the buyer's own OpenAI API key with no markup, so the cost picture differs from a typical SaaS. Mapping each model call clarifies the practical constraints the posting asks the PM to keep the team aligned on.",
    "briefKo": "Veilky의 모든 요금제는 구매자의 OpenAI API 키를 마크업 없이 사용하므로 비용 구조가 일반 SaaS와 다릅니다. 모델 호출을 한 장에 정리하면 공고가 요구하는 AI 통합·모델 사용의 현실적 제약을 팀과 맞출 수 있습니다.",
    "kpi": "One page listing model, trigger, token cost and key owner per feature",
    "kpiKo": "기능별 모델·호출 조건·토큰 비용·키 소유 주체 정리 1장",
    "gate": "Reviewed with the technical lead",
    "gateKo": "기술 리드와 검토 완료",
    "url": "/plan"
  },
  "async-cadence": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting stresses written async communication with a small remote team, reliable overlap and surfacing blockers early. A fixed Monday note makes follow-through visible without adding meetings.",
    "briefKo": "공고는 작은 원격 팀과의 서면 비동기 소통, 안정적인 업무 겹침, 빠른 블로커 공유를 강조합니다. 월요일 고정 현황 노트로 회의 없이 추진 상황을 드러냅니다.",
    "kpi": "A status note sent every week with no missed weeks",
    "kpiKo": "주간 현황을 빠짐없이 매주 발송",
    "gate": "",
    "gateKo": "",
    "url": "/plan"
  },
  "privacy-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Privacy-conscious design is explicit in the posting and in Veilky's own copy: transcripts stay on the computer, content sent for AI help goes to providers, and the site claims no third-party analytics. Each spec should state which of these applies.",
    "briefKo": "개인정보를 고려한 설계는 공고와 Veilky 자체 문구 모두에 명시돼 있습니다. 전사는 기기에 저장되고, AI 도움을 받는 내용은 제공자에게 전달되며, 사이트는 제3자 분석이 없다고 밝힙니다. 모든 스펙에 해당 여부를 적게 합니다.",
    "kpi": "Every new spec carries a data-flow line: local, provider or analytics",
    "kpiKo": "모든 신규 스펙에 데이터 흐름 항목 포함",
    "gate": "Checklist signed off on the next spec",
    "gateKo": "다음 스펙 1건에 적용 확인",
    "url": "/plan"
  },
  "competitor-benchmark": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Veilky's homepage claims most live copilots lock people into minimum $50+ monthly plans. Checking that against live competitor pricing gives the roadmap and the pricing test a factual baseline.",
    "briefKo": "Veilky 홈페이지는 대부분의 라이브 코파일럿이 월 50달러 이상 요금제를 요구한다고 주장합니다. 실제 경쟁사 가격과 대조하면 로드맵과 가격 실험의 사실 기준이 생깁니다.",
    "kpi": "A five-row comparison table with source links and checked prices",
    "kpiKo": "출처 링크와 가격이 검증된 비교표 5행",
    "gate": "Shared with leadership",
    "gateKo": "리더십에 공유 완료",
    "url": "/market-research/competitors"
  },
  "keyword-clusters": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Search suggestions for ai interview copilot, ai mock interview and interview practice ai lean heavily toward free, open-source and browser-extension queries. Clustering them shows where Veilky's paid Windows desktop app can answer intent and where it cannot.",
    "briefKo": "ai interview copilot, ai mock interview, interview practice ai 자동완성은 무료·오픈소스·브라우저 확장 질의가 많습니다. 검색어를 묶으면 유료 윈도우 데스크톱 앱이 의도에 답할 수 있는 영역과 아닌 영역이 드러납니다.",
    "kpi": "Five or fewer clusters, each mapped to a target page",
    "kpiKo": "5개 이하 클러스터와 각각의 목표 페이지 지정",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "demo-video": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Veilky is a Windows desktop workspace with live transcription, screenshots and saved answers, which is easier to show than describe. One short screen recording gives every channel a single link to share.",
    "briefKo": "Veilky는 실시간 전사·스크린샷·답변 저장을 갖춘 윈도우 데스크톱 작업 공간이라 설명보다 시연이 빠릅니다. 2분 내외 화면 녹화 하나로 모든 채널이 같은 링크를 공유하게 합니다.",
    "kpi": "One published video under two minutes with a tracked signup link",
    "kpiKo": "2분 이내 영상 1건 게시 및 추적 가능한 가입 링크 연결",
    "gate": "",
    "gateKo": "",
    "url": "/plan"
  },
  "seo-titles": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Veilky already publishes seven resource pages, from AI interview copilot to typing simulation. Aligning titles and meta descriptions with the keyword clusters is a cheap way to earn search impressions.",
    "briefKo": "Veilky는 AI interview copilot부터 typing simulation까지 리소스 페이지 7개를 이미 운영합니다. 제목과 메타 설명을 검색어 클러스터에 맞추는 것은 비용이 적게 드는 노출 확대 방법입니다.",
    "kpi": "All seven resource titles updated and indexed",
    "kpiKo": "리소스 페이지 7개 제목 수정 및 색인 확인",
    "gate": "Search Console shows the updated titles",
    "gateKo": "서치 콘솔에 새 제목 반영 확인",
    "url": "/market-research/search"
  },
  "ai-referral-tracking": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The dashboard tracks an AI referral share, so the funnel needs a clean way to label visits that arrive from AI assistants. Referrer tags make that share measurable instead of guessed.",
    "briefKo": "대시보드가 AI 유입 비중을 추적하므로 AI 도우미에서 오는 방문을 명확히 표시해야 합니다. 리퍼러 태그를 붙이면 그 비중을 추측이 아니라 측정값으로 볼 수 있습니다.",
    "kpi": "AI referral visits reported weekly by source",
    "kpiKo": "AI 도구별 유입 방문을 주간 보고",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "community-seed": {
    "priority": "P2",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Search suggestions show people asking about AI interview copilots on Reddit. Weekly, non-promotional threads build the trust that a paid desktop tool needs before anyone installs it.",
    "briefKo": "검색 자동완성에 AI interview copilot reddit 같은 질의가 보일 만큼 사람들이 레딧에서 묻고 있습니다. 홍보가 아닌 주간 준비 글은 유료 데스크톱 도구가 설치 전에 필요로 하는 신뢰를 쌓습니다.",
    "kpi": "Four threads posted with replies answered within a day",
    "kpiKo": "게시글 4건 및 24시간 내 답글 응대",
    "gate": "No removed posts or community warnings",
    "gateKo": "삭제·경고 없이 게시 유지",
    "url": "/market-research/channels"
  },
  "weekly-growth-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A short Friday review keeps the roadmap honest: what shipped, what moved the funnel, and which blocker needs a decision. A written recap replaces another status meeting.",
    "briefKo": "짧은 금요일 리뷰는 무엇이 배포됐고 무엇이 퍼널을 움직였으며 어떤 블로커에 결정이 필요한지 드러냅니다. 서면 요약으로 상태 회의를 대신합니다.",
    "kpi": "Twelve weekly recaps, each with one decision recorded",
    "kpiKo": "주간 리뷰 12회 및 회차별 결정 사항 1건 기록",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "signup-first-session": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Veilky's funnel runs from a web signup to a Windows download to a first practice session, and drop-off can hide at any handoff. Walking it as a newcomer turns that into a concrete fix list.",
    "briefKo": "Veilky의 퍼널은 웹 가입에서 윈도우 다운로드, 첫 연습 세션까지 이어지며 어느 단계에서든 이탈이 숨을 수 있습니다. 신규 사용자 입장에서 따라가면 구체적인 수정 목록이 나옵니다.",
    "kpi": "Friction list with owners and one fix shipped",
    "kpiKo": "마찰 지점 목록화 후 수정 1건 배포",
    "gate": "Re-test passes the same path in under five minutes",
    "gateKo": "재테스트에서 같은 경로 5분 내 통과",
    "url": "/"
  },
  "pricing-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Veilky's pitch is that other copilots sell months while it starts at $12 a week, yet the pricing page badges the $39 monthly plan as Best Value with 25% off. Testing how the low-commitment weekly offer is framed is the highest-leverage conversion test.",
    "briefKo": "Veilky는 다른 코파일럿과 달리 주 12달러부터 시작한다고 말하지만, 가격 페이지는 월 39달러 요금제에 25% 할인과 Best Value 배지를 붙입니다. 부담 없는 주간 옵션을 어떻게 보여 줄지가 가장 영향이 큰 전환 실험입니다.",
    "kpi": "Checkout starts per pricing-page visitor",
    "kpiKo": "가격 페이지 방문당 결제 시작 수",
    "gate": "Stop if refunds or support tickets rise",
    "gateKo": "환불·지원 문의가 늘면 중단",
    "url": "/market-research/competitors"
  },
  "onboarding-emails": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A signup that never downloads the Windows app is wasted. A three-email sequence can carry new users from account creation to their first practiced answer.",
    "briefKo": "윈도우 앱을 내려받지 않는 가입은 낭비입니다. 3통의 이메일로 새 사용자를 계정 생성에서 첫 연습 답변까지 이끕니다.",
    "kpi": "First session rate for emailed versus non-emailed signups",
    "kpiKo": "이메일 수신·미수신 그룹의 첫 세션 전환율",
    "gate": "Unsubscribe rate stays under 2%",
    "gateKo": "수신거부율 2% 미만 유지",
    "url": "/market-research/channels"
  },
  "billing-dropoff": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Checkout runs through Stripe and every plan asks buyers to bring their own OpenAI API key. Measuring where paid intent disappears shows whether pricing, key setup or trust is the blocker.",
    "briefKo": "결제는 Stripe로 이뤄지고 모든 요금제가 구매자 자신의 OpenAI API 키를 요구합니다. 결제 의사가 사라지는 지점을 재면 가격·키 설정·신뢰 중 무엇이 막는지 알 수 있습니다.",
    "kpi": "Checkout completion rate by plan and the top drop-off step",
    "kpiKo": "요금제별 결제 완료율과 최대 이탈 단계",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "roadmap-replan": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "By day 55 there is enough funnel and model-cost data to re-rank the roadmap the way the posting describes: product priorities turned into milestones and release plans, with practical AI constraints included.",
    "briefKo": "55일쯤이면 퍼널과 모델 비용 데이터가 쌓여 공고가 말한 방식대로 로드맵을 다시 세울 수 있습니다. 제품 우선순위를 마일스톤과 릴리스 계획으로 바꾸고 AI의 현실적 제약을 함께 적습니다.",
    "kpi": "Next quarter roadmap with ranked features and delivery dates",
    "kpiKo": "우선순위와 배포 일정이 담긴 다음 분기 로드맵",
    "gate": "Signed off by leadership",
    "gateKo": "리더십 승인 완료",
    "url": "/plan"
  },
  "ai-visibility-check": {
    "priority": "P2",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Buyers increasingly ask assistants for tool recommendations, and the dashboard tracks an AI referral share. A monthly check records whether Veilky is named and which pages get cited, pointing to content to fix.",
    "briefKo": "구매자는 점점 더 AI 도우미에게 도구 추천을 묻고, 대시보드는 AI 유입 비중을 추적합니다. 월간 점검으로 Veilky가 언급되는지, 어떤 페이지가 인용되는지 기록해 보완할 콘텐츠를 찾습니다.",
    "kpi": "Monthly mention log across three assistants",
    "kpiKo": "AI 도우미 3곳의 월간 언급 기록",
    "gate": "",
    "gateKo": "",
    "url": "/"
  }
};
