---
{
  "id": "k-fold-cross-validation",
  "name": "K겹 교차 검증",
  "aliases": [
    "K-Fold Cross-Validation",
    "KFold"
  ],
  "tags": [
    "모델 선택",
    "검증"
  ],
  "domains": [
    "ai"
  ],
  "definition": "K겹 교차 검증은 학습에 쓸 자료를 K개로 나누고 한 묶음씩 번갈아 검증에 쓰면서 나머지 묶음으로 매번 새로 학습하는 평가 방법입니다.",
  "summary": "한 번 정한 분할에서만 잘 나온 점수인지 살펴볼 수 있습니다. 실제로 만날 자료와 비슷한 사례가 검증 묶음에 들어가는지 점검합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dataset-split"
    },
    {
      "type": "related",
      "id": "overfitting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.KFold.html",
      "title": "scikit-learn · KFold",
      "scope": "KFold의 연속 분할 방식과 각 검증 묶음의 크기",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/cross_validation.html",
      "title": "scikit-learn · Cross-validation",
      "scope": "각 묶음을 검증 대상으로 한 번씩 사용하는 교차 검증 절차",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "자료 열 건을 세 묶음으로 나눌 때 매번 정확히 같은 수를 검증할 수 있을까요?",
    "answer": "열 건을 세 묶음으로 똑같이 나눌 수 없습니다. KFold는 앞 묶음부터 나머지를 한 건씩 배분해 4건, 3건, 3건으로 나눕니다."
  }
}
---

독립적인 문의 사례 12건을 세 묶음 A, B, C로 나눕니다. 첫 회에는 B와 C의 여덟 건으로 학습해 A의 네 건을 평가하고, 다음에는 A와 C로 B를 평가합니다. 마지막은 A와 B로 C를 평가합니다.

묶음마다 네 건 중 세 건, 두 건, 네 건을 맞혔다면 정확도는 75%, 50%, 100%입니다. 평균은 75%이지만 어느 묶음을 빼 놓았는지에 따라 점수가 많이 바뀝니다.

이전 회의 학습 결과를 그대로 이어 쓰면 검증할 사례를 이미 본 적이 있을 수 있습니다. 전처리 기준과 모델 계수도 그 회의 훈련 자료에서 다시 정해야 합니다.

scikit-learn의 KFold는 기본적으로 입력 순서를 섞지 않습니다. 날짜나 정답 순으로 정렬된 자료라면 묶음의 구성을 살피고 평가 목적에 맞는 분할을 고릅니다.
