---
{
  "id": "elastic-net-regression",
  "name": "엘라스틱넷 회귀",
  "aliases": [
    "Elastic Net Regression",
    "ElasticNet"
  ],
  "tags": [
    "선형 회귀",
    "규제"
  ],
  "domains": [
    "ai"
  ],
  "definition": "엘라스틱넷은 선형 회귀에서 계수의 절댓값 합과 제곱합에 대한 벌점을 함께 사용해 특성 선택과 계수 축소를 조절하는 방법입니다.",
  "summary": "비슷한 열이 많으면서 일부 열은 제외하고 싶을 때 두 벌점을 섞어 볼 수 있습니다. 전체 강도와 섞는 비율은 서로 다른 역할을 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "lasso-regression"
    },
    {
      "type": "compare",
      "id": "ridge-regression"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.ElasticNet.html",
      "title": "scikit-learn · ElasticNet",
      "scope": "ElasticNet에서 alpha와 l1_ratio가 정하는 벌점의 크기와 혼합",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/linear_model.html",
      "title": "scikit-learn · Linear Models",
      "scope": "상관관계가 높은 특성에서 계수의 공동 선택 경향",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 실험에서 혼합 비율을 같게 두고 alpha만 키웠습니다. 어떤 조건을 바꾼 것인가요?",
    "answer": "절댓값 항과 제곱 항에 적용하는 상대적인 혼합 규칙은 유지하고 두 벌점의 전체 강도를 높였습니다. 실제 계수는 다시 학습해야 알 수 있습니다."
  },
  "comparisonTable": {
    "caption": "선형 회귀에서 계수에 주는 벌점",
    "columns": [
      "모형",
      "벌점의 재료",
      "검토할 특성"
    ],
    "rows": [
      [
        "릿지",
        "제곱합",
        "큰 계수의 축소"
      ],
      [
        "라쏘",
        "절댓값 합",
        "일부 계수의 제외"
      ],
      [
        "엘라스틱넷",
        "두 합의 조합",
        "선택과 축소의 조절"
      ]
    ]
  }
}
---

월간 방문 수와 최근 30일 방문 수처럼 서로 닮은 열이 있고 거의 관련 없는 임시 코드 열도 있습니다. 라쏘가 비슷한 두 열 중 하나만 선택하는 현상이 반복될 때 두 벌점을 함께 시험합니다.

절댓값 합에 대한 벌점은 일부 계수를 0으로 만들 수 있습니다. 제곱합에 대한 벌점은 비슷한 예측을 내는 후보 사이에서 일부 계수에 크기가 몰리는 해의 비용을 높입니다.

scikit-learn의 ElasticNet에서 alpha는 전체 규제 강도를, l1_ratio는 두 항을 섞는 방식을 정합니다. 같은 alpha에서 l1_ratio가 1이면 라쏘의 목적함수가 되고 0.5이면 두 종류의 벌점이 모두 적용됩니다.

혼합 비율이 0.5라고 계수의 절반이 사라지거나 두 벌점의 실제 기여가 같아진다고 보장되지 않습니다. 훈련 구간별로 두 설정의 조합과 선택된 특성을 비교합니다.
