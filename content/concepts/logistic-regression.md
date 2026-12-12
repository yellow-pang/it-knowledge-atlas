---
{
  "id": "logistic-regression",
  "name": "이진 로지스틱 회귀",
  "aliases": [
    "Logistic Regression",
    "로짓 모형"
  ],
  "tags": [
    "지도학습",
    "확률 분류"
  ],
  "domains": [
    "ai"
  ],
  "definition": "이진 로지스틱 회귀는 특성의 가중합에 절편을 더한 점수를 시그모이드 함수로 바꾸어 두 범주 중 한쪽에 속할 확률을 추정하는 모델입니다.",
  "summary": "원래 선형 점수에는 음수도 들어갈 수 있습니다. 확률 범위 안으로 변환한 결과를 어디에서 양성으로 판정할지는 운영 조건에 따라 선택합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "linear-regression"
    },
    {
      "type": "prerequisite",
      "id": "classification"
    },
    {
      "type": "related",
      "id": "classification-threshold"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/linear_model.html",
      "title": "scikit-learn · Logistic regression",
      "scope": "선형 예측값의 시그모이드 변환과 이진 로지스틱 모형",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html",
      "title": "scikit-learn · LogisticRegression",
      "scope": "LogisticRegression의 분류 용도와 계수 및 절편",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "모델이 지연 확률을 0.6으로 냈는데 출고 알림 기준을 0.5에서 0.8로 올렸습니다. 어떤 결과가 달라질까요?",
    "answer": "예측 확률은 0.6 그대로이고 알림 대상에서 빠집니다. 확률을 추정하는 모델과 그 확률로 행동을 고르는 규칙을 나누어 봅니다."
  }
}
---

예약 취소를 예측하는 모형에서 점수를 예약 이후 경과 일수의 0.5배에서 2를 뺀 값으로 정했다고 합시다. 4일이 지나면 점수는 0이고 6일이 지나면 1입니다.

점수의 부호를 바꿔 지수함수에 넣고 1을 더한 다음 그 역수를 구하는 것이 시그모이드 변환입니다. 점수 0은 확률 0.5가 되고 점수 1은 약 0.731이 됩니다.

계수 0.5가 하루마다 취소 확률이 50%포인트 오른다는 뜻은 아닙니다. 선형 점수의 변화량이 같아도 시그모이드 곡선에서 어느 위치에 있느냐에 따라 확률 차이가 달라집니다.

확률이 0.7 이상이면 알림을 보낸다면 6일째는 대상이고 4일째는 빠집니다. 판단 기준을 바꿔도 학습한 계수와 해당 예약의 예측 확률 자체는 그대로입니다.
