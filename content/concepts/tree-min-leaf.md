---
{
  "id": "tree-min-leaf",
  "name": "결정 트리의 잎 노드 최소 표본 수",
  "aliases": [
    "Minimum Samples per Leaf",
    "min_samples_leaf"
  ],
  "tags": [
    "분류",
    "결정 트리"
  ],
  "domains": [
    "ai"
  ],
  "definition": "잎 노드 최소 표본 수는 결정 트리가 한 노드를 나눌 때 새로 생기는 양쪽에 각각 최소 몇 건이 있어야 하는지 정하는 조건입니다.",
  "summary": "한두 건만 따로 떼어 낸 규칙은 훈련 자료에서는 정확해 보여도 새 사례에 그대로 적용되기 어려울 수 있습니다. 작은 묶음을 어디까지 허용할지 결정합니다.",
  "relations": [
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
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html",
      "title": "scikit-learn · DecisionTreeClassifier",
      "scope": "분할 후 양쪽에 필요한 min_samples_leaf와 부모의 min_samples_split 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "표본이 다섯 건 남은 노드에서 잎마다 세 건을 요구하면 불순도를 크게 줄이는 질문이 있어도 나눌 수 있나요?",
    "answer": "양쪽에 각각 세 건을 두려면 최소 여섯 건이 필요합니다. 다섯 건으로는 어떤 질문도 그 조건을 만족하지 못합니다."
  }
}
---

회원 열 명의 가입 기간으로 재방문 여부를 예측합니다. 한 질문은 가입한 지 하루인 한 명과 나머지 아홉 명을 분리합니다. 다른 질문은 세 명과 일곱 명을 나눕니다.

scikit-learn의 결정 트리에 min_samples_leaf=3을 주면 첫 질문은 한쪽에 한 명밖에 없어 후보에서 빠집니다. 둘째 질문은 양쪽 모두 세 명 이상이라 이 조건은 통과합니다.

부모에 몇 명이 있어야 분할을 시도하는지를 정한 min_samples_split과는 검사 대상이 다릅니다. 부모에 열 명이 있어도 가능한 질문이 전부 한 명씩만 떼어 낸다면 잎의 최소 인원 조건을 만족하지 못합니다.

제한을 크게 둘수록 아주 작은 집단의 독특한 규칙을 놓칠 수도 있습니다. 새로운 회원으로 검증하면서 전체 성능과 소수 범주의 결과를 함께 비교합니다.
