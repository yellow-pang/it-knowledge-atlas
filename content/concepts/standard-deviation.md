---
{
  "id": "standard-deviation",
  "name": "표준편차",
  "aliases": [
    "Standard Deviation",
    "표준 편차"
  ],
  "tags": [
    "기술통계",
    "산포"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "표준편차는 분산의 음이 아닌 제곱근으로 평균 주변의 흩어진 정도를 원자료와 같은 단위로 나타낸 값입니다.",
  "summary": "분산이 초의 제곱으로 표시되면 응답 시간과 바로 비교하기 어렵습니다. 표준편차는 초 단위로 해석할 수 있으며 유난히 큰 값에 영향을 받습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "population-variance"
    },
    {
      "type": "prerequisite",
      "id": "sample-variance"
    },
    {
      "type": "related",
      "id": "data-range-width"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://numpy.org/doc/stable/reference/generated/numpy.std.html",
      "title": "NumPy · std",
      "scope": "std의 분산 제곱근과 ddof에 따른 계산 및 표본 추정의 한계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 공정의 평균 포장 무게가 500g으로 같고 표준편차가 각각 1g과 5g입니다. 어떤 점을 비교할 수 있나요?",
    "answer": "같은 방식으로 계산했다면 두 번째 공정의 무게가 평균 주변에서 더 크게 흩어집니다. 허용 범위를 벗어나는 비율까지 알려면 실제 분포나 초과 건수를 봐야 합니다."
  }
}
---

세 번의 파일 변환 시간이 8초, 10초, 12초입니다. 평균은 10초이고 편차를 제곱한 합은 8입니다. 관측한 세 값 자체를 설명하려면 분산은 8을 3으로 나눈 값이고 표준편차는 약 1.63초입니다.

시간을 모두 밀리초로 바꾸면 각 편차도 1,000배입니다. 분산의 숫자는 백만 배가 되지만 제곱근을 취한 표준편차는 시간 단위에 맞춰 1,000배가 됩니다.

같은 세 측정으로 보정한 표본분산을 쓰면 표준편차는 2초입니다. 서로 다른 도구의 값을 비교할 때는 분모를 결정하는 설정을 함께 기록합니다.

표준편차가 2초라고 해서 모든 완료 시간이 평균에서 2초 안에 든다고 보장하지는 않습니다. 일정 비율이 그 안에 들어간다고 말하려면 분포의 모양이나 실제 건수도 확인해야 합니다.
