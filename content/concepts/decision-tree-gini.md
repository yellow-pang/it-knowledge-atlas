---
{
  "id": "decision-tree-gini",
  "name": "결정 트리의 지니 불순도",
  "aliases": [
    "Gini Impurity",
    "지니 불순도"
  ],
  "tags": [
    "분류",
    "결정 트리"
  ],
  "domains": [
    "ai"
  ],
  "definition": "지니 불순도는 결정 트리의 한 노드에서 각 범주의 비율을 제곱해 더한 다음 1에서 뺀 값으로 범주가 얼마나 섞였는지 나타냅니다.",
  "summary": "한 종류만 남으면 불순도는 0입니다. 분할 후보를 비교할 때는 갈라진 양쪽이 몇 건씩 담고 있는지까지 반영해 얼마나 줄었는지 살핍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "classification"
    },
    {
      "type": "compare",
      "id": "support-vector-classifier"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/tree.html",
      "title": "scikit-learn · Decision Trees",
      "scope": "범주 비율 제곱으로 구성하는 지니 불순도와 표본 수를 반영한 분할",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html",
      "title": "scikit-learn · DecisionTreeClassifier",
      "scope": "DecisionTreeClassifier의 criterion에 지정하는 gini",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "열 건의 분류에서 한 질문이 다섯 건씩 나누지만 두 쪽 모두 기존과 범주 비율이 같습니다. 불순도가 줄어들까요?",
    "answer": "비율이 같으면 두 자식 노드의 불순도도 부모와 같습니다. 표본 수를 반영해 평균해도 같으므로 이 질문으로 얻는 감소량은 0입니다."
  }
}
---

여섯 건의 문의 중 세 건은 반품, 세 건은 교환입니다. 두 범주의 비율이 각각 0.5이므로 현재 지니 불순도는 1에서 0.25를 두 번 뺀 0.5입니다.

반품이라는 단어가 있는지를 물었더니 왼쪽에 반품 두 건만 모이고 오른쪽에는 반품 한 건과 교환 세 건이 남았습니다. 왼쪽 불순도는 0이고 오른쪽은 1에서 0.25의 제곱과 0.75의 제곱을 빼서 0.375입니다.

왼쪽은 여섯 건 중 두 건, 오른쪽은 네 건입니다. 이 비중으로 평균하면 분할 뒤 불순도는 0.25입니다. 현재 노드에서 0.25만큼 감소한 셈입니다.

한쪽이 완전히 순수해도 나머지 대부분이 그대로 섞여 있으면 전체 개선은 작습니다. 같은 노드에서 여러 질문을 이 기준으로 비교합니다.
