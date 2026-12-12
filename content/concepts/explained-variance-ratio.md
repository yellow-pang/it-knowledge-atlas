---
{
  "id": "explained-variance-ratio",
  "name": "주성분의 설명 분산 비율",
  "aliases": [
    "Explained Variance Ratio",
    "누적 설명 분산"
  ],
  "tags": [
    "차원 축소",
    "분산"
  ],
  "domains": [
    "ai"
  ],
  "definition": "설명 분산 비율은 주성분 하나를 따라 나타난 분산이 원자료에서 각 특성의 분산을 모두 더한 값 중 얼마나 되는지 나타내는 비율입니다.",
  "summary": "큰 성분부터 비율을 더하면 차원을 줄인 뒤 남는 변동량을 수치로 비교할 수 있습니다. 예측에 필요한 정보도 같은 비율만큼 유지된다고 단정하기 어렵습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "principal-component-analysis"
    },
    {
      "type": "related",
      "id": "model-evaluation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html",
      "title": "scikit-learn · PCA",
      "scope": "PCA의 explained_variance_ratio_와 보존할 성분 수의 관계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 주성분의 비율이 0.55, 0.30, 0.15입니다. 적어도 80%의 분산을 보존하려면 앞에서 몇 축을 선택할까요?",
    "answer": "첫 축만으로는 55%이고 둘째까지 더하면 85%입니다. 앞의 두 축이 최소 선택이며 정답 예측 성능은 별도로 측정해야 합니다."
  }
}
---

두 축 방향의 주성분 분산이 각각 8과 2입니다. 전체 분산의 합은 10이므로 첫 성분은 80%, 둘째 성분은 20%를 설명합니다. 첫 성분 하나만 남기면 전체의 20%에 해당하는 방향의 변동을 버립니다.

scikit-learn의 PCA에서 성분을 하나만 요청하면 explained_variance_ratio_에는 이 예의 0.8만 들어 있습니다. 선택한 한 성분 안에서 다시 100%로 비율을 맞추지 않습니다.

작은 분산 방향에 불량과 정상 제품을 구분하는 미세한 흔들림이 들어 있을 수도 있습니다. 분산의 크기는 입력이 얼마나 퍼져 있는지를 알려 주고 정답과의 연관성은 따로 판단해야 합니다.

성분 수를 줄여 모델을 가볍게 만들려면 훈련 자료에서 계산한 누적 비율과 실제 검증 점수, 처리 시간을 성분 수별로 나란히 비교합니다.
