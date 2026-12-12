---
{
  "id": "grid-search-cv",
  "name": "후보 조합을 모두 비교하는 그리드 탐색",
  "aliases": [
    "Grid Search",
    "GridSearchCV"
  ],
  "tags": [
    "모델 선택",
    "교차 검증"
  ],
  "domains": [
    "ai"
  ],
  "definition": "그리드 탐색은 모델을 학습하기 전에 정해야 하는 설정별 후보 목록을 만들고 그 조합을 모두 같은 평가 방식으로 비교하는 방법입니다.",
  "summary": "후보가 적고 비교 범위가 명확할 때 빠짐없이 조사할 수 있습니다. 후보 설정이 한 가지씩 늘어도 전체 학습 횟수는 곱으로 증가합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "estimator-pipeline"
    },
    {
      "type": "related",
      "id": "tree-min-leaf"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html",
      "title": "scikit-learn · GridSearchCV",
      "scope": "GridSearchCV의 param_grid 조합, 검증 점수 및 refit 단계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 설정이 각각 후보 두 개씩이고 다섯 묶음으로 검증합니다. 전체 자료에 다시 맞추는 단계를 빼면 몇 번 학습할까요?",
    "answer": "두 가지씩 세 번 조합하면 여덟 후보이고 각 후보를 다섯 번 학습해 40번입니다. 한 설정에 후보 두 개를 더 넣으면 이 횟수가 두 배가 됩니다."
  }
}
---

결정 트리의 최대 깊이를 2, 4, 6 중에서 고르고 잎의 최소 표본 수를 2와 5 중에서 고릅니다. 한 가지 깊이마다 잎 조건이 두 가지 있으므로 총 여섯 조합입니다.

각 조합을 네 묶음 교차 검증으로 평가하면 24번 학습합니다. scikit-learn의 GridSearchCV에서 refit=True라면 선택한 설정을 전체 탐색용 자료에 다시 맞추는 한 번이 추가됩니다.

평가할 기준도 먼저 정합니다. 드문 불량을 놓치는 비용이 크다면 정확도만 가장 높은 후보가 업무 목표와 맞지 않을 수 있습니다. 후보별 점수와 묶음별 차이도 살펴봅니다.

가장 높았던 검증 점수는 여러 후보 중 고르는 과정에 쓰였습니다. 최종 성능을 보고할 때는 설정 선택에 사용하지 않은 시험 자료로 한 번 더 확인합니다.
