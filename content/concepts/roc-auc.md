---
{
  "id": "roc-auc",
  "name": "ROC 곡선 아래 면적",
  "aliases": [
    "ROC AUC",
    "AUROC"
  ],
  "tags": [
    "분류 평가",
    "순위"
  ],
  "domains": [
    "ai"
  ],
  "definition": "이진 분류의 ROC AUC는 판정 기준을 바꿔 가며 가로축에 거짓양성률, 세로축에 참양성률을 표시한 곡선 아래의 면적입니다.",
  "summary": "점수가 클수록 양성에 가깝다고 두면 임의의 양성 사례가 음성 사례보다 높은 점수를 받는 경향을 평가할 수 있습니다. 특정 기준점의 정답률과 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "classification-threshold"
    },
    {
      "type": "prerequisite",
      "id": "confusion-matrix"
    },
    {
      "type": "compare",
      "id": "balanced-accuracy"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc",
      "title": "Google Machine Learning Crash Course · ROC and AUC",
      "scope": "ROC의 거짓양성률과 참양성률 및 임의 양성·음성 쌍의 순서 해석",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html",
      "title": "scikit-learn · roc_auc_score",
      "scope": "roc_auc_score가 받는 이진 분류 예측 점수",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "양성 점수가 0.3과 0.4, 음성은 0.1과 0.2입니다. 0.5 이상만 양성으로 판정하면 아무도 못 찾으니 AUC도 0일까요?",
    "answer": "모든 양성이 모든 음성보다 높은 점수를 받아 ROC AUC는 1입니다. 하나의 판정 기준에서 재현율이 0인 것과 전체 순서가 맞는 것은 함께 가능하므로 기준을 별도로 검토합니다."
  }
}
---

연체를 예측한 점수가 실제 연체 고객 두 명에게 0.9와 0.4이고 정상 고객 두 명에게 0.6과 0.2입니다. 양성 한 명과 음성 한 명을 고르는 쌍은 모두 네 가지입니다.

0.9는 두 정상 점수보다 모두 높고 0.4는 0.2보다만 높습니다. 동점이 없는 이 예에서 순서를 맞춘 쌍은 네 쌍 중 세 쌍이라 ROC AUC는 0.75입니다.

운영 기준을 0.5로 두면 연체 고객 한 명을 찾고 정상 고객 한 명을 잘못 표시합니다. 네 고객 중 실제 판정을 맞힌 사람은 두 명입니다. AUC 0.75를 이 기준에서 정확도 75%로 해석할 수 없는 이유입니다.

점수의 순서를 유지한 채 수치만 바꾸면 AUC가 같을 수 있습니다. 점수를 확률로 쓰려면 예측한 확률과 관측 비율이 얼마나 맞는지도 따로 확인합니다.
