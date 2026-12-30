type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "delivery",
    "name": [
      "Roadmap delivery loop",
      "로드맵 딜리버리 루프"
    ],
    "steps": [
      "Take the top item from the roadmap board, write a one-page spec with scope, model use, a privacy line and acceptance checks, split it into dated tasks with owners, and send the Monday async status until it ships through the release checklist.",
      "로드맵 보드의 최우선 항목을 골라 범위·모델 사용·개인정보·완료 기준을 담은 1페이지 스펙을 쓰고, 담당자와 날짜가 있는 태스크로 나눈 뒤, 릴리스 체크리스트로 배포될 때까지 월요일 비동기 현황을 보냅니다."
    ],
    "measurement": [
      "Cycle time per feature and share of releases that ship on the planned date",
      "기능별 리드타임과 계획한 날짜에 배포된 릴리스 비율"
    ],
    "channels": [
      "docs",
      "github",
      "slack"
    ]
  },
  {
    "id": "funnel",
    "name": [
      "Funnel measurement loop",
      "퍼널 측정 루프"
    ],
    "steps": [
      "Keep the event plan current, confirm landing, signup, download, first session and paid events fire, then review visits, activation and AI referrals every Friday and record one decision.",
      "이벤트 설계를 최신으로 유지하고 랜딩·가입·다운로드·첫 세션·결제 이벤트가 쌓이는지 확인한 뒤, 매주 금요일 방문·활성화·AI 유입을 점검하고 결정 사항을 하나 기록합니다."
    ],
    "measurement": [
      "Funnel event coverage and weekly activation rate",
      "퍼널 이벤트 커버리지와 주간 활성화율"
    ],
    "channels": [
      "analytics",
      "slack"
    ]
  },
  {
    "id": "research",
    "name": [
      "Search and competitor scan",
      "검색·경쟁사 스캔"
    ],
    "steps": [
      "Pull search suggestions and live competitor prices, cluster queries by intent, map each cluster to a Veilky page, then ask ChatGPT, Claude and Perplexity who they recommend and record what they cite.",
      "검색 자동완성과 경쟁사 가격을 모아 검색어를 의도별로 묶고 각 묶음을 Veilky 페이지에 연결한 뒤, ChatGPT·클로드·퍼플렉시티에 추천 도구를 물어 인용 출처를 기록합니다."
    ],
    "measurement": [
      "Search impressions per cluster and monthly AI referral visits",
      "클러스터별 검색 노출 수와 월간 AI 유입 방문"
    ],
    "channels": [
      "docs",
      "searchconsole",
      "chatgpt"
    ]
  },
  {
    "id": "growth",
    "name": [
      "Growth experiment cycle",
      "그로스 실험 사이클"
    ],
    "steps": [
      "Pick one problem with evidence, write a hypothesis, design an A/B test with sample size, period and guardrail, launch it on pricing or onboarding, then ship, extend or kill it at the Friday review.",
      "근거가 있는 문제 하나를 골라 가설을 쓰고 표본·기간·가드레일이 있는 A/B 실험을 설계해 가격 페이지나 온보딩 흐름에 적용한 뒤, 금요일 리뷰에서 반영·연장·중단을 정합니다."
    ],
    "measurement": [
      "Experiments launched per month and win rate of shipped tests",
      "월간 실험 수와 배포된 실험의 승률"
    ],
    "channels": [
      "experiment",
      "analytics"
    ]
  },
  {
    "id": "aiops",
    "name": [
      "AI model and privacy review",
      "AI 모델·개인정보 리뷰"
    ],
    "steps": [
      "Map every model call to its model, cost and key owner, check what data leaves the device against the privacy policy, write both into each spec, and refresh the map whenever a model or provider changes.",
      "모든 모델 호출을 모델·비용·키 소유 주체와 함께 정리하고, 기기를 떠나는 데이터가 개인정보 처리방침과 맞는지 확인해 스펙마다 적어 두며, 모델이나 제공자가 바뀔 때마다 다시 갱신합니다."
    ],
    "measurement": [
      "Cost per feature per active user and share of specs with a data-flow line",
      "활성 사용자당 기능 비용과 데이터 흐름 항목이 있는 스펙 비율"
    ],
    "channels": [
      "product",
      "docs"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "delivery",
  "roadmap-board": "delivery",
  "funnel-instrument": "funnel",
  "release-checklist": "delivery",
  "model-usage-map": "aiops",
  "async-cadence": "delivery",
  "privacy-review": "aiops",
  "competitor-benchmark": "research",
  "keyword-clusters": "research",
  "feature-priority": "delivery",
  "release-milestones": "delivery",
  "ai-referral-tracking": "funnel",
  "user-interviews": "delivery",
  "weekly-growth-review": "funnel",
  "signup-first-session": "growth",
  "pricing-test": "growth",
  "onboarding-emails": "growth",
  "billing-dropoff": "growth",
  "roadmap-replan": "delivery",
  "ai-visibility-check": "research"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
