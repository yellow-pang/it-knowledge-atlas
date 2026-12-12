---
{
  "id": "ordinal-encoding",
  "name": "범주를 정수로 부호화하기",
  "aliases": [
    "Ordinal Encoding",
    "OrdinalEncoder"
  ],
  "tags": [
    "특성 공학",
    "범주형"
  ],
  "domains": [
    "ai"
  ],
  "definition": "순서 인코딩은 한 범주형 특성의 각 값에 정한 순서대로 서로 다른 정수 코드를 부여하는 방법입니다.",
  "summary": "등급 사이에 실제 순서가 있다면 한 열에 그 관계를 유지할 수 있습니다. 정수 사이의 거리에 어떤 의미를 부여하게 되는지는 모델에 따라 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ordered-category"
    },
    {
      "type": "prerequisite",
      "id": "features-and-labels"
    },
    {
      "type": "compare",
      "id": "one-hot-encoding"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OrdinalEncoder.html",
      "title": "scikit-learn · OrdinalEncoder",
      "scope": "OrdinalEncoder의 범주 순서 지정과 handle_unknown 및 unknown_value 사용 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지역명 세 개에 가나다순으로 0, 1, 2를 부여했습니다. 코드 2가 코드 0보다 두 단계 높다는 해석을 해도 되나요?",
    "answer": "가나다순은 지역의 높고 낮음을 나타내지 않습니다. 순서가 없는 지역을 비교한다면 범주별 표시 열을 쓰거나 지역 간 의미 있는 정보를 별도로 구성합니다."
  }
}
---

작업 난이도가 쉬움, 보통, 어려움이라면 이 순서로 범주를 명시하고 각각 0, 1, 2를 줄 수 있습니다. 글자순으로 자동 결정한 목록이 현장의 난이도 순서와 같은지 확인합니다.

결정 트리가 코드 1.5 이하를 기준으로 나누면 쉬움과 보통이 한쪽에 놓이고 어려움이 다른 쪽으로 갑니다. 반면 선형식에 이 열 하나를 넣으면 한 단계 높아질 때 적용되는 계수는 두 구간에서 같습니다.

실제로 보통에서 어려움으로 갈 때 작업 시간이 훨씬 많이 늘어난다면 이 가정이 맞지 않을 수 있습니다. 등급별로 열을 나눠 주는 방법과 검증 결과를 비교합니다.

처음 보는 등급을 -1로 따로 표시해도 수치 비교에서는 쉬움보다 작게 취급될 수 있습니다. 미등록이라는 상태에 순서를 부여해도 되는지 따져야 합니다.
