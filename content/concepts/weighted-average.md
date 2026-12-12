---
{
  "id": "weighted-average",
  "name": "가중평균",
  "aliases": [
    "Weighted Mean",
    "Weighted Average"
  ],
  "tags": [
    "기술통계",
    "가중치"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "가중평균은 각 값에 그 값이 대표하는 양이나 중요도를 곱해 더한 다음 전체 가중치의 합으로 나눈 값입니다.",
  "summary": "묶음별 평균을 전체 평균으로 합칠 때 각 묶음이 대표하는 관측 수를 가중치로 쓸 수 있습니다. 이때 가중치가 실제 분모와 같은 의미인지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "arithmetic-mean"
    },
    {
      "type": "related",
      "id": "csv-chunk-reader"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://numpy.org/doc/stable/reference/generated/numpy.average.html",
      "title": "NumPy · average",
      "scope": "average에서 값과 가중치의 곱을 합해 가중치 합으로 나누는 규칙",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "첫 캠페인은 100번 노출 중 10번, 둘째는 900번 노출 중 18번 클릭됐습니다. 두 클릭률을 합칠 때 클릭 수를 가중치로 써도 될까요?",
    "answer": "클릭률의 분모는 노출 수입니다. 노출 수를 가중치로 쓰면 1,000번 중 28번으로 전체 클릭률은 2.8%가 됩니다."
  }
}
---

배송 기사 A는 두 건을 평균 30분에 처리했고 B는 여덟 건을 평균 10분에 처리했습니다. 두 평균의 중간인 20분은 기사 한 명씩에 같은 비중을 줄 때의 결과입니다.

배송 한 건당 평균이 필요하면 A의 총시간 60분과 B의 총시간 80분을 더한 뒤 전체 열 건으로 나눕니다. 결과는 14분입니다. 두 평균에 각각 2와 8을 곱하는 계산이 바로 총시간을 복원하는 단계입니다.

건수 대신 20%와 80%로 가중치를 바꿔도 두 가중치의 비가 같으므로 답은 같습니다. 다만 두 기사 모두 배송이 없어 가중치 합이 0이면 평균을 구할 수 없습니다.

묶음별 평균이 소수점에서 반올림됐다면 총시간을 정확히 복원하기 어렵습니다. 재집계가 잦은 보고서에는 합계와 건수도 남깁니다.
