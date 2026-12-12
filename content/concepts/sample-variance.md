---
{
  "id": "sample-variance",
  "name": "표본분산과 자유도 보정",
  "aliases": [
    "Sample Variance",
    "베셀 보정",
    "Bessel Correction"
  ],
  "tags": [
    "추정",
    "자유도"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "보정한 표본분산은 표본평균을 기준으로 구한 편차의 제곱합을 표본 수보다 하나 작은 수로 나눠 모집단 분산을 추정한 값입니다.",
  "summary": "같은 자료를 갖고도 관측된 자료만 설명할지 더 큰 모집단의 분산을 추정할지에 따라 분모가 달라집니다. 함수의 기본 설정을 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "population-variance"
    },
    {
      "type": "related",
      "id": "probability-sampling"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://numpy.org/doc/stable/reference/generated/numpy.var.html",
      "title": "NumPy · var",
      "scope": "표본평균 사용 시 ddof=1에 따른 분모와 불편 추정",
      "checked": "2026-12-12"
    },
    {
      "url": "https://docs.python.org/3/library/statistics.html#statistics.variance",
      "title": "Python statistics · variance",
      "scope": "variance와 pvariance의 구분",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 분석 도구가 같은 열에 분산 9와 10을 냈습니다. 관측이 열 개라면 분모 차이로 설명할 수 있을까요?",
    "answer": "편차 제곱합이 90이면 10으로 나눌 때 9, 9로 나눌 때 10이 나옵니다. 결측을 제외하고 실제 사용한 개수와 자유도 설정을 대조합니다."
  }
}
---

한 공정에서 독립적으로 뽑은 세 부품의 길이가 4, 6, 8mm입니다. 표본평균은 6mm이고 편차의 제곱합은 8입니다. 이 세 값의 분포만 설명하면 3으로 나눌 수 있습니다.

공정 전체의 분산을 추정할 때는 평균도 이 세 값에서 구했다는 점이 중요합니다. 표본평균을 빼면 편차의 합이 0이라 두 편차를 알고 나면 마지막 편차는 이미 정해집니다.

독립이고 같은 분포에서 뽑은 표본에서 모분산이 유한하면 제곱합을 3에서 1을 뺀 2로 나누는 보정으로 평균적으로 모분산을 맞출 수 있습니다. 이 표본의 결과는 4mm²입니다.

NumPy의 var에서 ddof=1이 이 분모를 정합니다. 하나만 관측했다면 분모가 0이라 이 방식으로 분산을 추정할 수 없습니다.
