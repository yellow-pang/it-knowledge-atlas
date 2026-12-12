---
{
  "id": "stratified-k-fold",
  "name": "범주 비율을 고려한 층화 교차 검증",
  "aliases": [
    "Stratified K-Fold",
    "StratifiedKFold"
  ],
  "tags": [
    "모델 선택",
    "불균형"
  ],
  "domains": [
    "ai"
  ],
  "definition": "층화 교차 검증은 각 검증 묶음에 들어갈 정답 범주의 비율을 전체 자료의 비율에 가깝게 유지하도록 표본을 나누는 방법입니다.",
  "summary": "드문 범주의 관측이 특정 묶음에만 몰리면 나머지 묶음에서 해당 범주의 성능을 평가하기 어렵습니다. 층화로 분배를 조절할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "k-fold-cross-validation"
    },
    {
      "type": "prerequisite",
      "id": "classification"
    },
    {
      "type": "related",
      "id": "precision-recall"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.StratifiedKFold.html",
      "title": "scikit-learn · StratifiedKFold",
      "scope": "범주별 비율에 가까운 검증 묶음 구성",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/cross_validation.html",
      "title": "scikit-learn · Cross-validation",
      "scope": "희귀 범주 누락을 줄이기 위한 층화의 용도와 해석상 제약",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "양성이 10%, 음성이 90%인 자료에서 층화 분할을 하면 양쪽이 검증 묶음마다 절반씩 될까요?",
    "answer": "가능한 한 원래 비율인 10%와 90%에 가깝게 나눕니다. 범주 수를 같게 만드는 재표집과 구분해야 합니다."
  }
}
---

불량품 네 개와 정상 제품 16개가 있는 자료를 네 번에 걸쳐 검증합니다. 불량품이 입력 끝에 모인 채 다섯 건씩 단순 분할하면 첫 세 묶음에 불량품이 하나도 없습니다.

층화해서 나누면 각 검증 묶음에 불량품 한 개와 정상 네 개를 배치할 수 있습니다. 전체의 불량 비율 20%를 유지하면서 각 회차마다 불량품을 찾는지 평가할 수 있습니다.

불량품이 두 개뿐이면 네 묶음에 모두 넣을 수 없습니다. 검증 횟수를 줄이거나 표본을 더 모을지 판단합니다. 한 묶음에 불량품 하나만 있어도 재현율은 0과 1 사이에서 크게 흔들립니다.

층화는 이미 수집한 자료의 범주 구성을 반영합니다. 실제 공장의 불량률이 수집 자료와 다르다면 이 분할만으로 실제 운영 비율을 되살릴 수 없습니다.
