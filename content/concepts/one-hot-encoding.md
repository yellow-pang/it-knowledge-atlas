---
{
  "id": "one-hot-encoding",
  "name": "원핫 인코딩",
  "aliases": [
    "One-Hot Encoding",
    "OneHotEncoder"
  ],
  "tags": [
    "특성 공학",
    "범주형"
  ],
  "domains": [
    "ai"
  ],
  "definition": "원핫 인코딩은 범주마다 열을 따로 만들고 해당하는 범주의 위치에 1을, 다른 위치에 0을 넣는 표현 방식입니다.",
  "summary": "택배 수령 방법처럼 크기 순서가 없는 값을 정수 하나로 표현하면 모델이 숫자의 순서나 거리를 의미 있게 쓸 수 있습니다. 독립된 표시 열을 사용하면 이런 문제를 줄입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "features-and-labels"
    },
    {
      "type": "related",
      "id": "ordered-category"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html",
      "title": "scikit-learn · OneHotEncoder",
      "scope": "범주별 이진 열 생성과 handle_unknown이 ignore인 경우 및 기준 범주 제거",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "상품마다 고유한 상품 번호를 원핫 열로 쓰려 합니다. 새 상품이 빠르게 늘 때 어떤 부담이 생길까요?",
    "answer": "번호 종류만큼 열이 늘어나고 새 번호가 훈련 목록에 없을 가능성이 높습니다. 유용한 상품 분류나 속성도 함께 쓰는 방법과 미등록 처리 규칙을 검토합니다."
  }
}
---

수령 방법은 방문, 문 앞, 보관함 세 가지입니다. 이 순서대로 열을 만들면 문 앞을 고른 주문은 0, 1, 0으로 표현됩니다. 보관함을 선택하면 0, 0, 1이 됩니다.

분석자가 임의로 부여한 1번과 3번이 1번과 2번보다 더 멀다는 정보는 사라집니다. 각 열은 해당 방법을 사용했는지만 보여 줍니다.

훈련 때 없었던 경비실이 새로 들어오면 scikit-learn의 OneHotEncoder는 기본 설정에서 오류를 냅니다. handle_unknown='ignore'를 선택하면 해당 특성의 열이 모두 0이 됩니다.

기준 범주의 열을 미리 하나 뺐다면 그 범주도 모두 0일 수 있습니다. 미등록 범주와 기준 범주를 구별해야 하는 서비스라면 미등록을 따로 표시하고 빈도도 추적합니다.
