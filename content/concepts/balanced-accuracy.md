---
{
  "id": "balanced-accuracy",
  "name": "균형 정확도",
  "aliases": [
    "Balanced Accuracy"
  ],
  "tags": [
    "분류 평가",
    "불균형"
  ],
  "domains": [
    "ai"
  ],
  "definition": "균형 정확도는 각 범주에 실제로 속한 사례 중 바르게 분류한 비율을 구하고 그 비율들을 같은 비중으로 평균한 값입니다.",
  "summary": "다수 범주 한쪽만 잘 맞혀 전체 정확도가 높아지는 상황을 살펴볼 수 있습니다. 모든 범주의 성능에 같은 비중을 둔다는 가정을 분명히 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "confusion-matrix"
    },
    {
      "type": "prerequisite",
      "id": "precision-recall"
    },
    {
      "type": "compare",
      "id": "f1-score"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.balanced_accuracy_score.html",
      "title": "scikit-learn · balanced_accuracy_score",
      "scope": "각 범주의 재현율을 평균하는 기본 균형 정확도 정의",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 범주의 재현율이 90%, 60%, 30%이고 첫 범주의 사례가 압도적으로 많습니다. 기본 균형 정확도는 얼마일까요?",
    "answer": "세 재현율을 같은 비중으로 더해 셋으로 나눈 60%입니다. 첫 범주의 사례 수가 많아도 그 범주의 비중을 더 높이지 않습니다."
  }
}
---

정상 주문 98건과 확인이 필요한 주문 2건이 있습니다. 모두 정상이라고 판정하면 전체 정확도는 98%입니다. 실제 정상 98건을 모두 찾았지만 확인이 필요한 두 건은 전부 놓쳤습니다.

범주별 재현율은 정상에서 100%, 확인 필요에서 0%입니다. 두 값을 같은 비중으로 평균한 균형 정확도는 50%가 됩니다.

다른 모형이 정상 98건 중 90건을 맞히고 확인 대상 두 건을 모두 찾으면 전체 정확도는 92%로 낮아집니다. 균형 정확도는 약 91.84%와 100%를 평균해 약 95.92%로 오릅니다.

두 건뿐인 소수 범주에서는 한 건만 달라져도 재현율이 50%포인트 움직입니다. 점수가 크게 개선돼 보일 때는 범주별 관측 수와 다른 표본에서의 결과도 확인합니다.
