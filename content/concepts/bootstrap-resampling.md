---
{
  "id": "bootstrap-resampling",
  "name": "부트스트랩 재표집",
  "aliases": [
    "Bootstrap Resampling",
    "복원 재표집"
  ],
  "tags": [
    "통계",
    "추정"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "부트스트랩은 관측한 표본에서 같은 수의 관측을 복원 추출하는 과정을 반복하고 매번 통계량을 다시 계산해 추정값의 변동을 살펴보는 방법입니다.",
  "summary": "한 번 측정한 중앙값이 표본 구성에 따라 얼마나 달라질지 가늠할 수 있습니다. 어떤 단위를 서로 독립적으로 다시 뽑아도 되는지 판단해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "probability-sampling"
    },
    {
      "type": "prerequisite",
      "id": "median-value"
    },
    {
      "type": "related",
      "id": "sampling-bias"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html",
      "title": "SciPy · bootstrap",
      "scope": "원표본 크기의 복원 재표집과 통계량 분포로 신뢰구간 생성",
      "checked": "2026-12-12"
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm",
      "title": "NIST · Confidence Limits for the Mean",
      "scope": "신뢰수준의 반복 표집 해석",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "주중에만 수집한 서비스 응답에서 재표집 횟수를 크게 늘리면 주말 특유의 지연까지 확인할 수 있을까요?",
    "answer": "주말 관측이 원표본에 없어 반복으로는 보완할 수 없습니다. 주말도 포함해 표본을 수집하고 관심 있는 기간의 구성을 반영해야 합니다."
  }
}
---

독립적인 세 작업의 완료 시간이 2분, 5분, 9분입니다. 각 기록을 뽑고 다시 후보에 넣으면서 세 번 고르면 2, 2, 9가 나올 수 있습니다. 이 표본의 중앙값은 2분입니다.

다른 반복에서 5, 9, 9가 나오면 중앙값은 9분입니다. 이렇게 얻은 중앙값의 분포로 추정의 변동을 살핍니다. 단순한 백분위 방식은 이 분포의 양쪽에서 정한 비율만큼을 잘라 신뢰구간을 만듭니다.

신뢰수준은 같은 절차를 반복할 때 구간이 실제 값을 포함하는 비율과 관련됩니다. 이 예시에서는 표본이 작아 가능한 중앙값 자체가 적습니다. 반복을 수천 번 더 해도 처음 자료에 없던 관측을 새로 모은 효과는 생기지 않습니다.

같은 이용자가 남긴 수십 건은 서로 닮았을 수 있습니다. 이용자별 차이가 관심사라면 이용자를 뽑을 때 그 사람의 기록을 함께 옮기는 설계도 검토합니다.
