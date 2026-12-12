---
{
  "id": "randomized-search-cv",
  "name": "정해진 횟수로 설정을 뽑는 무작위 탐색",
  "aliases": [
    "Randomized Search",
    "RandomizedSearchCV"
  ],
  "tags": [
    "모델 선택",
    "교차 검증"
  ],
  "domains": [
    "ai"
  ],
  "definition": "무작위 탐색은 설정별로 후보 목록이나 확률분포를 지정하고 그 안에서 정한 수만큼 조합을 뽑아 검증하는 방법입니다.",
  "summary": "전체 조합 수가 많아도 예산에 맞춰 탐색 횟수를 정할 수 있습니다. 어떤 범위와 분포에서 뽑는지가 결과에 영향을 줍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "grid-search-cv"
    },
    {
      "type": "related",
      "id": "probability-sampling"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.RandomizedSearchCV.html",
      "title": "scikit-learn · RandomizedSearchCV",
      "scope": "RandomizedSearchCV의 n_iter와 후보 목록 또는 확률분포에 따른 복원 여부",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "후보 열 개에서 세 개만 뽑았습니다. 매번 같은 난수 상태로 처음부터 다시 실행하면 열 후보 전체를 언젠가는 비교할까요?",
    "answer": "같은 조건과 같은 난수 상태라면 같은 후보가 다시 나올 수 있습니다. 전체를 확인하려면 남은 후보를 따로 관리하거나 전수 탐색을 씁니다."
  }
}
---

분류기의 비용 계수에 스무 후보, 커널의 감마에 열 후보가 있습니다. 모두 비교하면 200개입니다. 세 묶음 교차 검증에 허용된 학습이 60번이라면 스무 조합을 뽑아 평가할 수 있습니다.

scikit-learn의 RandomizedSearchCV에서 n_iter=20으로 두고 모든 설정에 유한한 목록을 쓰면 중복 없이 조합을 뽑습니다. 하나라도 확률분포를 사용하면 복원 방식으로 바뀝니다.

각 조합에서 어떤 성능이 나올지는 평가해 봐야 합니다. 뽑지 않은 180개 중 더 좋은 값이 있을 수 있으므로 가장 좋은 조합을 전부 확인했다고 말할 수 없습니다.

시도한 설정과 점수, 난수 상태를 저장하면 같은 시도를 재현하거나 유망한 구간을 좁혀 다음 탐색을 계획할 수 있습니다. 선택 뒤 재학습 비용도 별도로 잡습니다.
