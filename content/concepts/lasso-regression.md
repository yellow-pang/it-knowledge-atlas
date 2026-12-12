---
{
  "id": "lasso-regression",
  "name": "라쏘 회귀",
  "aliases": [
    "Lasso Regression",
    "라소 회귀",
    "L1 정규화 회귀"
  ],
  "tags": [
    "선형 회귀",
    "특성 선택"
  ],
  "domains": [
    "ai"
  ],
  "definition": "라쏘 회귀는 오차에 계수 절댓값 합에 비례하는 벌점을 더해 일부 계수가 정확히 0이 될 수 있게 하는 선형 회귀입니다.",
  "summary": "입력 후보가 많을 때 어떤 열이 예측식에 남았는지 살펴볼 수 있습니다. 서로 비슷한 열 사이에서는 어느 쪽이 남는지가 표본에 따라 달라질 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ridge-regression"
    },
    {
      "type": "related",
      "id": "feature-standardization"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Lasso.html",
      "title": "scikit-learn · Lasso",
      "scope": "Lasso의 계수 절댓값 합과 조정 강도",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/linear_model.html",
      "title": "scikit-learn · Linear Models",
      "scope": "상관된 특성에서 라쏘와 엘라스틱넷의 선택 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "계수 하나가 0이 되자 그 변수를 바꾸면 결과에 아무런 인과적 영향이 없다고 해석했습니다. 무엇이 문제일까요?",
    "answer": "현재 자료와 다른 입력, 규제 강도 아래에서 예측식이 그 열을 쓰지 않았다는 뜻입니다. 원인과 결과를 판정하려면 별도의 연구 설계가 필요합니다."
  }
}
---

방문 횟수와 광고 노출 수로 다음 주 이용 시간을 예측합니다. 방문 횟수만으로 이미 충분히 설명된다면 광고 노출 계수를 조금 넣어도 예측 오차가 거의 줄지 않을 수 있습니다.

0에서 출발한 계수를 0.1로 바꾸면 절댓값 합은 0.1이 늘어납니다. 같은 변화에서 제곱합은 0.01만 늘어납니다. 절댓값은 0 부근에서도 크기에 비례한 비용을 물리므로 오차 감소가 부족하면 0으로 두는 해가 나올 수 있습니다.

두 열이 거의 같은 정보를 주면 이번 자료에서는 한 열만 남고 다른 자료에서는 반대가 될 수 있습니다. 0이 된 열이 모든 상황에서 쓸모없다는 결론은 성급합니다.

검증 구간마다 선택된 열과 점수를 기록하면 성능뿐 아니라 선택의 안정성도 확인할 수 있습니다. 열의 단위와 규제 강도를 함께 관리합니다.
