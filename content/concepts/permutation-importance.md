---
{
  "id": "permutation-importance",
  "name": "열을 섞어 재는 특성 중요도",
  "aliases": [
    "Permutation Importance",
    "순열 중요도"
  ],
  "tags": [
    "모델 해석",
    "특성 평가"
  ],
  "domains": [
    "ai"
  ],
  "definition": "순열 중요도는 이미 학습된 모델에서 한 입력 열의 값만 행 사이에서 섞은 뒤 평가 점수가 얼마나 떨어지는지 측정하는 방법입니다.",
  "summary": "열의 값 목록은 유지한 채 해당 사례와의 연결을 끊어 봅니다. 특정 모델이 특정 자료에서 그 열에 얼마나 의존했는지 조사할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "model-evaluation"
    },
    {
      "type": "prerequisite",
      "id": "features-and-labels"
    },
    {
      "type": "compare",
      "id": "explained-variance-ratio"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.inspection.permutation_importance.html",
      "title": "scikit-learn · permutation_importance",
      "scope": "학습된 모델에서 기준 점수와 특성별 순열 후 점수 차이 및 반복별 변동 계산",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/permutation_importance.html",
      "title": "scikit-learn · Permutation feature importance",
      "scope": "강하게 상관된 입력이 개별 특성 중요도를 낮춰 보이게 하는 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "어떤 열을 섞은 뒤 검증 정확도가 0.80에서 0.82로 올랐습니다. 중요도가 음수면 이 열을 바로 삭제해야 할까요?",
    "answer": "이번 차이는 -0.02입니다. 우연한 변동인지 반복해서 확인하고 해당 열을 뺀 모델도 별도로 학습해 새 검증 자료에서 성능을 비교합니다."
  }
}
---

배송 지연 분류기가 검증 주문 100건 중 90건을 맞혔습니다. 원래 주문의 거리 열만 무작위로 뒤섞고 무게, 접수 시각, 정답과 학습된 모델은 그대로 둡니다.

같은 검증 주문에서 72건을 맞혔다면 이번 거리 열의 중요도는 정확도 차이인 0.18입니다. 거리 값 자체는 모두 남아 있지만 각 주문에 원래 붙었던 거리라는 연결이 끊겼습니다.

한 번 우연히 비슷한 값끼리 바뀌면 점수 변화가 작을 수 있습니다. 같은 열을 여러 번 독립적으로 섞어 평균 하락 폭과 그 변동도 봅니다. 다음 열을 조사할 때는 원래 표로 돌아갑니다.

거리와 거의 같은 정보를 주는 다른 열이 있으면 거리만 섞어도 모델이 잘 맞힐 수 있습니다. 점수가 적게 떨어졌다는 결과를 실제 배송 거리가 지연에 영향을 주지 않는다는 인과 결론으로 확대하지 않습니다.
