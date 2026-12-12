---
{
  "id": "support-vector-classifier",
  "name": "서포트 벡터 분류기와 마진",
  "aliases": [
    "Support Vector Classifier",
    "SVC",
    "SVM"
  ],
  "tags": [
    "분류",
    "마진"
  ],
  "domains": [
    "ai"
  ],
  "definition": "서포트 벡터 분류기는 두 범주 사이에 여유 폭을 크게 두면서 경계 가까이 있거나 잘못 분류한 훈련 사례의 손실도 함께 줄이는 분류기입니다.",
  "summary": "선형으로 나눌 때 경계와 가까운 사례가 경계를 정하는 데 중요한 역할을 합니다. 마진을 넓히는 목표와 훈련 사례의 위반을 줄이는 목표 사이의 비중을 조절할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "classification"
    },
    {
      "type": "prerequisite",
      "id": "feature-standardization"
    },
    {
      "type": "related",
      "id": "overfitting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/svm.html",
      "title": "scikit-learn · Support Vector Machines",
      "scope": "선형 분류의 마진 최대화와 손실에 대한 비용 및 지지 벡터",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html",
      "title": "scikit-learn · SVC",
      "scope": "SVC의 C와 규제 강도 관계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "거리 축 한쪽 끝에 이미 경계에서 충분히 먼 정상 기록이 한 건 더 생겼습니다. 넓은 마진을 가진 선형 경계가 반드시 이동할까요?",
    "answer": "기존 마진을 침범하지 않고 같은 방향으로 충분히 떨어진 관측은 경계를 바꾸지 않을 수 있습니다. 경계 가까이의 지지 벡터와 위반 사례를 살펴봅니다."
  }
}
---

기계의 진동을 한 축에 놓았더니 정상은 1과 2, 점검 대상은 6과 7에 있습니다. 두 무리를 틀리지 않게 나누는 기준은 3도 되고 5도 됩니다.

여유 폭을 최대로 두려면 양쪽에서 가장 가까운 2와 6의 가운데인 4에 경계를 둡니다. 충분히 큰 비용 계수로 학습한 선형 분류기에서 이 두 관측은 경계를 결정하는 지지 벡터가 됩니다.

근처에 예외 사례가 들어오면 완벽한 분리와 넓은 마진을 동시에 얻기 어려울 수 있습니다. 비용 계수 C가 크면 마진 안으로 들어오거나 잘못 분류하는 데 따르는 손실에 더 큰 무게가 실립니다.

C를 계속 키우면 잘못 입력된 사례까지 따르려 할 수 있습니다. 거리의 의미가 특성 단위에 좌우되므로 입력 크기를 맞춘 뒤 검증 자료에서 C를 비교합니다.
