---
{
  "id": "random-forest-classifier",
  "name": "랜덤 포레스트 분류기",
  "aliases": [
    "Random Forest Classifier",
    "랜덤 포리스트"
  ],
  "tags": [
    "앙상블",
    "결정 트리"
  ],
  "domains": [
    "ai"
  ],
  "definition": "랜덤 포레스트는 여러 결정 트리를 학습하면서 각 분할에서 살펴볼 특성도 무작위로 골라 트리들의 예측을 결합하는 모델입니다.",
  "summary": "가장 강한 특성 하나가 항상 같은 첫 질문으로 선택되면 트리들이 비슷해집니다. 질문 후보를 바꾸어 다른 특성으로부터 얻는 정보도 활용할 기회를 줍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "bootstrap-aggregation"
    },
    {
      "type": "related",
      "id": "tree-min-leaf"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html",
      "title": "scikit-learn · RandomForestClassifier",
      "scope": "기본 복원 추출과 분할별 max_features 및 트리의 범주 확률 평균",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 트리가 각각 범주 A에 0.51을, 세 번째가 0.01을 줍니다. 이진 분류에서 A를 고른 트리가 둘이면 전체도 A일까요?",
    "answer": "확률을 평균하면 A는 약 0.343이고 나머지 범주는 약 0.657입니다. 각 트리의 1등만 세는 방식과 다른 선택을 할 수 있습니다."
  }
}
---

배송 지연을 예측하는 자료에 거리, 무게, 출고 시간, 지역 특성이 있습니다. 모든 트리가 첫 질문으로 거리만 택하면 비슷한 상황에서 함께 틀릴 수 있습니다.

분할에서 검토할 특성 수를 둘로 설정해 한 노드에서는 거리와 무게를, 다른 노드에서는 출고 시간과 지역을 후보로 받을 수 있습니다. 선택된 후보 안에서는 불순도를 얼마나 줄이는지 비교합니다.

scikit-learn의 RandomForestClassifier는 기본적으로 트리마다 복원 표집을 하고 각 트리가 낸 범주별 확률을 평균합니다. 한 트리에서 정한 특성 두 개만 그 트리 전체에 계속 쓰는 방식과 구별합니다.

트리 수를 늘리면 평균이 안정될 여지는 있지만 저장 공간과 예측 시간도 늘어납니다. 검증 점수가 거의 바뀌지 않는 구간에서 자원 사용량을 함께 비교합니다.
