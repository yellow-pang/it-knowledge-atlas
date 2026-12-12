---
{
  "id": "average-precision",
  "name": "양성 순위를 평가하는 평균 정밀도",
  "aliases": [
    "Average Precision",
    "AP"
  ],
  "tags": [
    "분류 평가",
    "순위"
  ],
  "domains": [
    "ai"
  ],
  "definition": "평균 정밀도는 분류 점수의 기준을 낮추며 재현율이 늘어날 때마다 그 증가분에 해당 시점의 정밀도를 곱해 더한 지표입니다.",
  "summary": "양성이 목록 앞쪽에 모이면 적은 후보를 살펴보고도 많은 양성을 찾을 수 있습니다. 첫 번째 양성 뒤에 있는 나머지 양성의 위치도 점수에 영향을 줍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "precision-recall"
    },
    {
      "type": "compare",
      "id": "roc-auc"
    },
    {
      "type": "related",
      "id": "mean-reciprocal-rank"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html",
      "title": "scikit-learn · average_precision_score",
      "scope": "평균 정밀도의 재현율 증가분을 가중치로 사용한 합산과 선형 보간 방식의 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "양성 두 개 중 하나는 항상 맨 앞이고 다른 하나가 2위에서 4위로 밀렸습니다. 동점이 없다면 평균 정밀도는 어떻게 달라질까요?",
    "answer": "둘 다 처음 두 자리였을 때는 1입니다. 4위까지 가서 두 번째 양성을 만나면 그때 정밀도는 0.5라서 두 정밀도의 평균은 0.75로 낮아집니다."
  }
}
---

우선 검토할 문의 네 건을 긴급 점수가 높은 순으로 늘어놓았습니다. 실제로는 첫째와 셋째만 긴급이며 점수에 동점은 없습니다.

첫 건까지 보면 정밀도는 1이고 두 긴급 건 중 하나를 찾아 재현율은 0.5입니다. 둘째는 일반 문의라 재현율이 그대로입니다. 셋째까지 보면 정밀도는 3분의 2이고 재현율은 1이 됩니다.

재현율이 두 번에 걸쳐 0.5씩 늘었으므로 1과 3분의 2에 각각 0.5를 곱해 더합니다. 평균 정밀도는 약 0.833입니다. 마지막 일반 문의는 재현율을 늘리지 않습니다.

점수에 동점이 있으면 같은 점수의 후보를 함께 포함하는 기준으로 계산합니다. 정밀도와 재현율의 점들을 직선으로 이은 면적은 scikit-learn의 평균 정밀도와 다를 수 있습니다.
