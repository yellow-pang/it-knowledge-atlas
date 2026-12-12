---
{
  "id": "sample-quantile",
  "name": "표본 분위수",
  "aliases": [
    "Sample Quantile",
    "백분위수"
  ],
  "tags": [
    "기술통계",
    "순위"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "표본 분위수는 정렬한 관측에서 지정한 비율에 해당하는 위치의 값을 추정해 분포를 요약하는 수치입니다.",
  "summary": "상위 지연을 나타내는 백분위수는 비율을 시간에 곱해 구할 수 없습니다. 순서상의 위치를 정하고 그 위치에 대응하는 측정값을 읽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "median-value"
    },
    {
      "type": "related",
      "id": "quantile-qcut"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://numpy.org/doc/stable/reference/generated/numpy.quantile.html",
      "title": "NumPy · quantile",
      "scope": "quantile의 기본 linear 추정에서 정렬한 값 사이의 위치와 보간",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "값이 1, 2, 5, 6, 9일 때 같은 기본 선형 방식의 25백분위수는 얼마인가요?",
    "answer": "첫 위치 0과 마지막 위치 4 사이에서 4의 4분의 1은 1입니다. 위치 1은 두 번째 관측인 2이며 이 경우 보간할 필요가 없습니다."
  }
}
---

네 작업의 처리 시간이 2초, 4초, 8초, 20초입니다. 75백분위수를 구하려면 먼저 작은 값부터 정렬하고 사용할 계산법을 정합니다.

NumPy의 기본 선형 방식은 첫 값을 위치 0, 마지막 값을 위치 3으로 둡니다. 3에 0.75를 곱한 위치 2.25는 8초에서 20초 쪽으로 4분의 1만큼 움직인 곳이므로 11초입니다.

11초는 실제 기록에 없는 값입니다. 가까운 관측을 택하거나 누적 비율이 기준을 넘는 지점을 고르는 다른 방법에서는 결과가 달라질 수 있고 표본이 작으면 차이가 두드러집니다.

서비스 지연을 비교할 때는 백분위 수준과 측정 기간, 표본 수, 계산 방식을 함께 맞춥니다. 서버별 백분위수를 단순 평균해도 전체 요청의 순위는 복원되지 않습니다.
