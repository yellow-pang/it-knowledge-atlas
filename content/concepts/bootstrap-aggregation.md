---
{
  "id": "bootstrap-aggregation",
  "name": "복원 표집으로 예측을 모으는 배깅",
  "aliases": [
    "Bagging",
    "Bootstrap Aggregating"
  ],
  "tags": [
    "앙상블",
    "분류"
  ],
  "domains": [
    "ai"
  ],
  "definition": "배깅은 훈련 자료에서 복원 추출한 여러 표본으로 각각 모델을 학습하고 결과를 모아 예측의 변동을 줄이는 방법입니다.",
  "summary": "학습 자료가 조금만 달라져도 규칙이 크게 변하는 결정 트리처럼 불안정한 모델에서 효과를 기대할 수 있습니다. 여러 모델이 똑같은 실수를 하면 평균으로도 해결하기 어렵습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "bootstrap-resampling"
    },
    {
      "type": "prerequisite",
      "id": "decision-tree-gini"
    },
    {
      "type": "related",
      "id": "overfitting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.BaggingClassifier.html",
      "title": "scikit-learn · BaggingClassifier",
      "scope": "기본 분류기별로 다른 표본을 뽑는 방식과 확률 평균 및 투표",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기본 모델 세 개가 모두 같은 데이터에서 똑같은 규칙을 학습해 같은 값만 냅니다. 이 결과를 여러 번 평균하면 변동을 줄일 수 있을까요?",
    "answer": "같은 값을 평균하면 그대로입니다. 서로 다른 표본에서 모델을 학습했을 때 각 모델의 오차가 얼마나 다르게 나타나는지 확인해야 합니다."
  }
}
---

반품을 예측하려고 네 주문 A, B, C, D에서 네 번씩 다시 뽑습니다. 첫 학습 자료는 A, A, C, D이고 다음은 B, C, C, D일 수 있습니다. 어떤 주문은 두 번 들어가고 어떤 주문은 빠집니다.

각 표본에서 별도 트리를 만들면 같은 새 주문을 보더라도 서로 다른 규칙이 적용될 수 있습니다. 세 트리가 반품 확률을 0.2, 0.4, 0.9로 내놓았다면 이를 평균한 값은 0.5입니다.

scikit-learn의 BaggingClassifier는 기본 모델이 범주별 확률을 주면 그 확률을 평균합니다. 확률을 주지 않는 분류기라면 각 범주에 대한 투표 비율을 사용할 수 있습니다.

원래 훈련 자료에 특정 지역 주문이 전혀 없다면 복원 추출해도 그 지역 정보는 늘지 않습니다. 여러 번 뽑기 전에 원자료가 예측 대상과 맞는지 살펴야 합니다.
