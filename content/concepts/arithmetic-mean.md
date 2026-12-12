---
{
  "id": "arithmetic-mean",
  "name": "산술평균",
  "aliases": [
    "Arithmetic Mean",
    "산술 평균"
  ],
  "tags": [
    "기술통계",
    "대표값"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "산술평균은 관측값을 모두 더한 뒤 계산에 참여한 값의 개수로 나눈 대표값입니다.",
  "summary": "합계를 모든 관측에 똑같이 나눠 준 값으로 해석할 수 있습니다. 총량 추산에는 유용하지만 유난히 큰 한 건 때문에 대부분이 경험한 값과 멀어질 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-aggregate"
    },
    {
      "type": "related",
      "id": "statistical-outlier"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.python.org/3/library/statistics.html#statistics.mean",
      "title": "Python statistics · mean",
      "scope": "mean의 합계와 자료 개수에 따른 산술평균 계산 및 극단값 영향",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "평일 다섯 날의 방문자 수가 평균 12명입니다. 주말 이틀의 방문자가 모두 0명이면 일주일 하루 평균도 12명일까요?",
    "answer": "평일 합계 60명은 그대로지만 나누는 일수가 7일이 되어 약 8.57명입니다. 영업일 평균과 달력 기준 평균은 분모가 다릅니다."
  }
}
---

작은 인쇄소에서 네 주문을 처리하는 데 2분, 3분, 3분, 20분이 걸렸습니다. 합계는 28분이고 네 주문에 고르게 나누면 주문당 평균은 7분입니다.

실제로 7분 걸린 주문은 없습니다. 평균 7분에 네 건을 곱하면 원래 총 작업 시간 28분을 복원할 수 있어 기계의 전체 사용량을 계산하는 데 유용합니다.

마지막 주문만 40분으로 바뀌면 합계는 48분, 평균은 12분으로 증가합니다. 앞선 세 주문은 여전히 3분 이내입니다. 짧은 주문을 맡긴 고객의 일반적인 경험을 설명하기에는 평균 하나가 부족합니다.

아직 끝나지 않은 주문의 시간을 0분으로 넣어도 계산 결과가 달라집니다. 어떤 주문까지 끝난 것으로 세고 빠진 측정을 어떻게 처리했는지 함께 밝혀야 합니다.
