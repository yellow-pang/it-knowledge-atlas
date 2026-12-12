---
{
  "id": "quantile-qcut",
  "name": "관측 수에 맞춰 구간 나누기",
  "aliases": [
    "Quantile Binning",
    "pandas.qcut"
  ],
  "tags": [
    "구간화",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "분위수 구간화는 관측값을 크기순으로 놓고 각 구간에 비슷한 수가 들어가도록 표본의 분포에서 경계를 구하는 방법입니다.",
  "summary": "표본마다 경계가 달라지며 같은 값이 한꺼번에 몰리면 요청한 개수만큼 구간을 나누기 어려울 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "fixed-bin-cut"
    },
    {
      "type": "compare",
      "id": "sql-window-ranking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.qcut.html",
      "title": "pandas · qcut",
      "scope": "qcut의 표본 분위수 기반 경계 생성과 중복 경계 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 지점에서 각자 상위 25% 고객을 뽑았습니다. 한 지점의 상위 고객은 다른 지점의 하위 고객보다 항상 많이 샀을까요?",
    "answer": "지점마다 경계 금액이 다르므로 순위만으로 비교할 수 없습니다. 실제 금액을 비교하거나 같은 경계로 두 지점을 분류해야 합니다."
  }
}
---

고객 네 명의 구매액이 1만원, 2만원, 3만원, 100만원입니다. 최솟값과 최댓값 사이를 같은 폭으로 둘로 나누면 처음 세 명이 모두 아래쪽에 놓입니다.

pandas의 qcut에 q=2를 주면 이 표본의 중앙인 2.5만원을 경계로 두 명씩 나뉩니다. 두 구간에 속한 인원은 같아도 구매액 범위와 매출 합계까지 같아지지는 않습니다.

무료 이용자가 많아 여러 분위수의 경계가 0원으로 겹치면 오류가 날 수 있습니다. duplicates='drop'으로 겹친 경계를 빼면 실제 구간 수가 줄어들므로 결과의 구간과 이름을 다시 확인합니다.

매달 경계를 새로 구하면 같은 금액을 쓴 고객의 등급도 달라질 수 있습니다. 절대 금액의 변화를 추적하려면 기준 달의 경계를 저장해 다음 달에도 적용하는 방법을 고려합니다.
