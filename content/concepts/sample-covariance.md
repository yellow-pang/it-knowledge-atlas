---
{
  "id": "sample-covariance",
  "name": "표본공분산",
  "aliases": [
    "Sample Covariance",
    "공분산"
  ],
  "tags": [
    "통계",
    "연관성"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "표본공분산은 짝지어 측정한 두 변수에서 각각의 평균을 뺀 편차끼리 곱하고 그 합을 표본 수보다 하나 작은 수로 나눈 값입니다.",
  "summary": "각 변수의 평균을 기준으로 두 관측이 함께 높거나 함께 낮으면 양의 곱이 생깁니다. 한쪽만 상대적으로 높다면 음의 곱이 생깁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sample-variance"
    },
    {
      "type": "related",
      "id": "pandas-index-alignment"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.python.org/3/library/statistics.html#statistics.covariance",
      "title": "Python statistics · covariance",
      "scope": "covariance의 짝지은 두 입력과 표본공분산의 부호 및 계산",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "관측 기간의 평균 기온보다 더운 날에는 난방 사용량이 그 기간의 평균 사용량보다 낮고, 평균 기온보다 추운 날에는 더 높습니다. 이런 날의 두 편차를 곱하면 어떤 부호인가요?",
    "answer": "두 값의 편차가 서로 반대 부호라 음의 곱이 쌓입니다. 기온과 사용량을 같은 날짜끼리 맞춘 뒤 계산해야 이런 관계를 볼 수 있습니다."
  }
}
---

세 건의 출력 작업에서 문서 쪽수가 1, 2, 3이고 대응하는 처리 시간이 4초, 6초, 8초입니다. 평균은 각각 2쪽과 6초입니다.

첫 작업은 쪽수가 평균보다 1쪽 적고 시간도 2초 짧아 편차끼리 곱하면 2입니다. 둘째는 0이고 셋째는 두 편차가 모두 양수라 곱이 2입니다. 합계 4를 2로 나눈 표본공분산은 2입니다.

시간을 밀리초로 바꾸면 시간 편차가 1,000배가 되어 공분산도 2,000으로 늘어납니다. 같은 작업 관계를 다른 단위로 기록했을 뿐인데 숫자가 커지는 이유입니다.

짝을 맞추는 일도 중요합니다. 쪽수와 시간 열을 서로 따로 정렬하면 실제로 오래 걸린 작업이 어느 문서였는지 사라져 원래 자료와 다른 관계가 만들어질 수 있습니다.
