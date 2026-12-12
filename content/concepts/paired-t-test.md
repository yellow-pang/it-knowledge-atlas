---
{
  "id": "paired-t-test",
  "name": "대응표본 t 검정",
  "aliases": [
    "Paired t-test",
    "대응표본 검정"
  ],
  "tags": [
    "통계",
    "가설 검정"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "대응표본 t 검정은 서로 짝을 이루는 두 측정값의 차이를 구한 뒤 모집단에서 그 차이의 평균이 0인지 평가하는 검정입니다.",
  "summary": "같은 기기에서 변경 전후를 비교할 때는 각 기기가 얼마나 달라졌는지가 관측 단위입니다. 기기의 순서를 따로 정렬하면 짝별 변동이 잘못 계산될 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sample-variance"
    },
    {
      "type": "compare",
      "id": "exact-binomial-test"
    },
    {
      "type": "related",
      "id": "pandas-index-alignment"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm",
      "title": "NIST · Analysis of paired observations",
      "scope": "짝별 차이의 평균과 표준편차로 검정 통계량을 구성하는 과정",
      "checked": "2026-12-12"
    },
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_rel.html",
      "title": "SciPy · ttest_rel",
      "scope": "ttest_rel의 대응하는 두 표본과 차이의 방향",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "개편 전 고객 열 명과 개편 후 새 고객 열 명의 만족도를 각각 측정했습니다. 인원수가 같다는 이유로 대응표본 검정을 써도 될까요?",
    "answer": "같은 사람을 반복 측정했거나 사전에 정한 실질적 대응이 있어야 합니다. 임의로 줄 번호를 맞추면 그 차이에 짝을 이룰 근거가 없습니다."
  }
}
---

서로 독립적으로 뽑은 다섯 장비에서 설정을 바꾸기 전과 후의 작업 시간을 쟀습니다. 같은 장비끼리 이전 시간에서 이후 시간을 빼니 4초, 2초, 3초, 1초, 5초로 모두 줄었습니다.

차이의 평균은 3초이고 보정한 표본분산은 2.5입니다. 차이의 표준편차를 장비 수 5의 제곱근으로 나누면 평균 차이의 표준오차가 약 0.707초입니다.

평균 차이를 이 표준오차로 나누면 검정 통계량은 약 4.24입니다. 평균 차이가 0이라는 가설 아래 자유도 4인 t 분포와 비교합니다. 작은 표본에서 이 해석은 차이들이 정규분포를 따른다는 가정에 특히 민감합니다.

새 설정을 항상 두 번째로 시험했다면 예열 효과도 시간 차이를 만들 수 있습니다. 검정만으로 설정 변경이 유일한 원인이라고 결론 내리기는 어렵습니다.
