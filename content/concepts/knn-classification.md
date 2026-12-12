---
{
  "id": "knn-classification",
  "name": "k 최근접 이웃 분류",
  "aliases": [
    "K-Nearest Neighbors Classifier",
    "KNN"
  ],
  "tags": [
    "지도학습",
    "분류"
  ],
  "domains": [
    "ai"
  ],
  "definition": "k 최근접 이웃 분류는 새 관측과 가장 가까운 훈련 사례 k개를 찾고 그 사례들의 정답을 모아 새 관측의 범주를 예측하는 방법입니다.",
  "summary": "분류에 사용할 거리를 정하면 새 사례마다 주변 이웃이 달라집니다. 몇 이웃까지 포함할지와 가까운 사례를 더 중요하게 볼지도 결과를 바꿉니다.",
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
      "type": "compare",
      "id": "k-means-clustering"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsClassifier.html",
      "title": "scikit-learn · KNeighborsClassifier",
      "scope": "KNeighborsClassifier에서 n_neighbors와 거리 기준 및 가중 투표와 동점의 영향",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "이웃을 홀수인 세 개로 정했습니다. 세 범주를 구별할 때 투표 결과가 반드시 하나로 정해질까요?",
    "answer": "세 이웃이 서로 다른 범주라면 한 표씩 동점입니다. 거리 가중치나 동점 처리 방식, 해당 사례 주변의 훈련 분포를 확인합니다."
  }
}
---

장비의 진동 수치 한 가지로 점검 여부를 예측합니다. 새 수치는 10이고 과거 기록은 9에서 점검 필요, 12와 13에서 정상입니다. 새 기록과의 거리는 각각 1, 2, 3입니다.

가장 가까운 한 건만 따르면 점검 필요입니다. 가까운 세 건에 한 표씩 주면 정상 두 표가 이깁니다. 같은 세 건이라도 거리의 역수를 가중치로 쓰면 점검 필요 쪽의 1이 정상 쪽의 0.5와 약 0.33을 합한 값보다 큽니다.

기록이 늘어나면 새 값이 들어올 때마다 가까운 후보를 찾는 비용도 고려해야 합니다. 센서마다 단위가 다를 때는 어떤 특성이 거리를 지배하는지 살펴봅니다.

훈련 자료에서 가까운 순서의 경계에 거리가 같은 서로 다른 범주의 사례가 있으면 선택이 자료 순서에 영향을 받을 수 있습니다. 검증 자료로 이웃 수와 거리 기준을 함께 비교합니다.
