---
{
  "id": "group-k-fold",
  "name": "그룹이 겹치지 않는 교차 검증",
  "aliases": [
    "Group K-Fold",
    "GroupKFold"
  ],
  "tags": [
    "모델 선택",
    "데이터 누수"
  ],
  "domains": [
    "ai"
  ],
  "definition": "그룹 교차 검증은 같은 사람이나 장비처럼 묶어야 하는 관측을 같은 편에 두어 한 회의 훈련 자료와 검증 자료가 그룹을 공유하지 않게 하는 방법입니다.",
  "summary": "한 대상에서 여러 번 잰 값은 서로 비슷할 수 있습니다. 새로운 대상을 만났을 때의 성능을 알려면 그 대상에서 나온 기록을 통째로 빼 놓아야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "k-fold-cross-validation"
    },
    {
      "type": "related",
      "id": "data-leakage"
    },
    {
      "type": "compare",
      "id": "stratified-k-fold"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html",
      "title": "scikit-learn · GroupKFold",
      "scope": "GroupKFold에서 동일 그룹의 분리 금지와 필요한 고유 그룹 수",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "학생 한 명이 쓴 여러 글을 행마다 나눴습니다. 새 학생의 글에서도 잘 동작하는지 알려면 무엇을 그룹으로 삼을까요?",
    "answer": "학생을 구별하는 공통 키를 그룹으로 둡니다. 같은 학생의 글이 한 회차의 훈련과 검증 양쪽에 들어가지 않게 해야 새 작성자에 대한 결과를 볼 수 있습니다."
  }
}
---

공장 세 곳의 센서 기록이 각각 백 건씩 있습니다. 새 공장에 설치할 고장 예측기를 평가하려고 행을 무작위로 섞으면 훈련과 검증에 모두 같은 공장이 들어갈 수 있습니다.

모델이 고장의 공통 신호보다 공장별 진동 특징을 익혀도 익숙한 공장에서는 좋은 점수를 받을 수 있습니다. 세 공장 번호를 그룹으로 지정하고 세 묶음으로 나누면 한 회마다 공장 하나의 백 건을 전부 검증에 둡니다.

scikit-learn의 GroupKFold에는 행마다 소속을 나타내는 그룹 값이 필요합니다. 고유 공장이 세 곳이면 서로 다른 그룹을 쓰는 검증 묶음을 네 개로 만들 수 없습니다.

새 공장으로 옮길 때와 기존 공장의 다음 주를 예측할 때는 필요한 검증 방식이 다릅니다. 어느 대상을 처음 보게 되는지 먼저 정합니다.
