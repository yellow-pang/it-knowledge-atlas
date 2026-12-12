---
{
  "id": "project-baseline",
  "name": "프로젝트 기준선",
  "aliases": [
    "Project Baseline",
    "기준 계획",
    "일정 기준선",
    "원가 기준선"
  ],
  "tags": [
    "성과 측정",
    "예측",
    "계획 대비 실적",
    "승인"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "프로젝트 기준선은 실제 수행 결과가 계획과 얼마나 다른지 판단하기 위해 승인해 둔 범위·일정·비용 등의 비교 기준입니다.",
  "summary": "납품 예정일을 15일에서 18일로 다시 예상해도 기존 약속과의 차이는 남습니다. 승인한 날짜, 지금 예상하는 날짜, 실제 끝난 날짜를 따로 기록해야 차이가 드러납니다.",
  "relations": [
    {
      "type": "related",
      "id": "project-scope"
    },
    {
      "type": "related",
      "id": "software-configuration-management"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "APM · Project management glossary",
      "url": "https://www.apm.org.uk/resources/glossary/",
      "checked": "2026-12-12",
      "scope": "Baseline, Baseline cost(s), Baseline schedule, Forecast의 구분"
    },
    {
      "title": "APM · What is change control?",
      "url": "https://www.apm.org.uk/resources/what-is-project-management/what-is-change-control/",
      "checked": "2026-12-12",
      "scope": "승인된 기준선 변경에 대한 평가와 계획 갱신"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "승인된 완료일은 8일이고 중간 예상은 12일이었습니다. 계획 변경 승인 없이 10일에 끝냈다면 계획 준수 여부와 예측 오차를 어떻게 설명할까요?",
    "answer": "승인된 기준선보다 이틀 늦었습니다. 마지막 예상보다는 이틀 일찍 끝났습니다. 12일은 중간 예측이므로 이 날짜를 기준으로 계획을 지켰다고 보고할 수 없습니다."
  },
  "comparisonTable": {
    "caption": "완료일 세 가지",
    "columns": [
      "기록",
      "답하는 질문"
    ],
    "rows": [
      [
        "기준일",
        "언제까지 끝내기로 했나?"
      ],
      [
        "예상일",
        "지금 보면 언제 끝날까?"
      ],
      [
        "실제일",
        "언제 끝났나?"
      ]
    ]
  }
}
---

학습 앱 개편팀은 6월 15일까지 검색 화면을 교체하고 비용을 500만 원으로 잡았습니다. 의사결정권자가 승인한 이 계획을 이후 진척과 비용을 살피는 기준으로 삼습니다.

6월 10일에 시험에서 문제가 발견돼 18일에 끝날 것으로 예상합니다. 예상일만 보면 남은 준비를 조정할 수 있고 기준일과 비교하면 3일 지연이 예상된다는 사실도 알 수 있습니다.

실제로 17일에 작업을 마쳤다면 마지막 예상보다는 하루 일찍 끝났고 당초 기준보다는 이틀 늦었습니다. 일정을 다시 예상할 때마다 기준일을 덮어쓰면 두 판단을 구분하기 어렵습니다.

사업 중에 새 요구사항을 받아 공식적으로 기한을 변경할 수도 있습니다. 이때는 바뀐 기준이 언제부터 적용되는지, 누가 어떤 범위 변경을 승인했는지 이전 기준과 함께 남겨야 과거 보고서를 해석할 수 있습니다.
