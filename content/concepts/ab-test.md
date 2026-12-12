---
{
  "id": "ab-test",
  "name": "A/B 테스트",
  "aliases": [
    "A/B Testing",
    "AB 테스트",
    "무작위 대조 실험"
  ],
  "tags": [
    "대조군",
    "실험군",
    "전환율"
  ],
  "domains": [
    "ai"
  ],
  "definition": "A/B 테스트는 대상자를 무작위로 나누어 기존 방식과 변경한 방식을 제공하고 미리 정한 결과 지표를 비교하는 실험입니다.",
  "summary": "검색 화면이 바뀐 뒤 신청이 늘어도 마침 개강이 겹쳤다면 원인을 가리기 어렵습니다. 같은 기간에 사용자별로 화면을 무작위 배정해 변화를 비교합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "conditional-probability"
    },
    {
      "type": "related",
      "id": "model-evaluation"
    },
    {
      "type": "compare",
      "id": "association-rule-metrics"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Microsoft Research · Online Experimentation at Microsoft",
      "url": "https://www.microsoft.com/en-us/research/publication/online-experimentation-at-microsoft/",
      "checked": "2026-12-12",
      "scope": "온라인 통제 실험에서 무작위 배정과 실험 설계가 원인 파악에 미치는 영향"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기존 화면 500명 중 50명, 새 화면 400명 중 48명이 예약했습니다. 사용자당 한 번씩 센 예약률은 어느 쪽이 몇 퍼센트포인트 높나요? 기존 화면은 지난달에만, 새 화면은 이번 달에만 보였다면 왜 결론을 보류해야 하나요?",
    "answer": "기존 10%, 새 화면 12%로 새 화면이 2퍼센트포인트 높습니다. 달마다 행사나 이용자 구성이 달라졌을 수 있습니다. 같은 기간에 무작위로 배정하고 우연에 따른 차이도 점검해야 합니다."
  }
}
---

온라인 강의 검색 결과에 수업 시작일을 표시할지 정하려고 합니다. 검색에 참여한 사용자 중 일주일 안에 강의를 신청한 사용자 비율을 비교하기로 합니다.

같은 기간에 사용자를 무작위로 배정합니다. A에는 기존 화면을, B에는 시작일이 있는 화면을 보여 줍니다. 한 사용자가 여러 번 들어와도 같은 화면을 보고 분모에는 한 번만 들어가게 합니다.

A의 1,000명 중 100명, B의 1,000명 중 120명이 신청했습니다. 신청률은 각각 10%와 12%입니다. 절대 차이는 2퍼센트포인트이고 기존 신청률을 기준으로 본 상대 증가는 20%입니다.

이 숫자는 이번 표본의 결과입니다. 무작위로 배정해도 우연히 차이가 날 수 있어 불확실성을 살펴야 합니다. 특정 화면에서만 신청 이벤트가 누락됐다면 실험을 더 오래 해도 잘못된 기록이 바로잡히지 않습니다.
