---
{
  "id": "robust-scaling",
  "name": "중앙값과 사분위범위로 크기 맞추기",
  "aliases": [
    "Robust Scaling",
    "RobustScaler"
  ],
  "tags": [
    "전처리",
    "이상치"
  ],
  "domains": [
    "ai"
  ],
  "definition": "강건한 스케일링은 주로 훈련 열의 중앙값을 빼고 사분위범위로 나눠 극단값의 영향을 덜 받는 기준으로 크기를 맞추는 변환입니다.",
  "summary": "분포 가운데를 기준으로 삼기 때문에 일부 값이 유난히 커져도 변환 기준이 비교적 안정적입니다. 유난히 큰 관측 자체는 결과에 남습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "interquartile-range"
    },
    {
      "type": "prerequisite",
      "id": "features-and-labels"
    },
    {
      "type": "compare",
      "id": "feature-standardization"
    },
    {
      "type": "compare",
      "id": "min-max-scaling"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.RobustScaler.html",
      "title": "scikit-learn · RobustScaler",
      "scope": "RobustScaler의 중앙값 중심 이동과 기본 25백분위수에서 75백분위수까지의 폭",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "모든 판매 금액에 같은 수수료 500원을 더한 뒤 훈련 기준도 함께 다시 계산합니다. 사분위범위가 양수라면 변환된 값은 달라질까요?",
    "answer": "중앙값도 500원 늘고 두 사분위수의 차이는 그대로입니다. 각 값에서 중앙값을 뺄 때 증가분이 상쇄되어 결과가 같습니다."
  },
  "comparisonTable": {
    "caption": "입력 열의 기준이 달라지는 세 변환",
    "columns": [
      "방법",
      "먼저 빼는 값",
      "기본으로 나누는 값"
    ],
    "rows": [
      [
        "표준화",
        "평균",
        "표준편차"
      ],
      [
        "최소·최대 변환",
        "최솟값",
        "전체 범위"
      ],
      [
        "강건한 변환",
        "중앙값",
        "사분위범위"
      ]
    ]
  }
}
---

다섯 건의 결제 금액이 1만원, 2만원, 3만원, 4만원, 100만원입니다. 큰 결제 한 건 때문에 평균은 22만원이지만 중앙값은 3만원입니다.

scikit-learn의 RobustScaler 기본 설정에서는 아래 사분위수 2만원과 위 사분위수 4만원의 차이인 2만원으로 나눕니다. 4만원은 3만원을 빼고 2만원으로 나눠 0.5가 됩니다.

가장 큰 100만원은 같은 방식으로 계산하면 48.5입니다. 이 관측을 삭제하거나 최대 크기를 1로 제한하는 처리가 따로 이루어지지 않았음을 알 수 있습니다.

무료 이용자가 대부분인 서비스에서는 두 사분위수가 모두 0이 될 수 있습니다. 이때 가운데 폭으로 차이를 표현하기 어려우므로 유료 여부를 별도 특성으로 둘지 검토합니다.
