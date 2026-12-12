---
{
  "id": "feature-standardization",
  "name": "특성 표준화",
  "aliases": [
    "Standardization",
    "StandardScaler"
  ],
  "tags": [
    "전처리",
    "스케일링"
  ],
  "domains": [
    "ai"
  ],
  "definition": "특성 표준화는 각 입력값에서 훈련 자료의 해당 열 평균을 빼고 그 열의 표준편차로 나누어 크기를 맞추는 변환입니다.",
  "summary": "평균을 기준으로 어느 방향에 얼마나 떨어졌는지를 표준편차 단위로 볼 수 있습니다. 새로운 관측에도 훈련 때 구한 같은 기준을 적용합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "features-and-labels"
    },
    {
      "type": "prerequisite",
      "id": "standard-deviation"
    },
    {
      "type": "related",
      "id": "data-leakage"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html",
      "title": "scikit-learn · StandardScaler",
      "scope": "열별 훈련 평균과 표준편차를 저장하는 방식 및 분산 0인 특성 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "훈련 자료에서 주문액 평균이 4만원이고 표준편차가 2만원입니다. 오늘 새 주문 한 건이 8만원이면 오늘 자료의 평균을 새로 구해야 할까요?",
    "answer": "기존 모델에는 훈련 기준을 그대로 적용합니다. 8만원에서 4만원을 빼고 2만원으로 나눈 값은 2입니다. 오늘 한 건으로 다시 맞추면 다른 기준이 됩니다."
  }
}
---

택배의 이동 거리는 km로, 무게는 g으로 기록합니다. 두 물품에서 거리 차가 2이고 무게 차가 500이면 숫자 그대로 계산한 거리에는 무게가 큰 영향을 줍니다. 무게 단위만 kg으로 바꿔도 결과가 달라집니다.

훈련 자료의 무게 평균이 1,000g이고 표준편차가 250g이라면 1,500g은 평균에서 두 표준편차만큼 위에 있습니다. 표준화한 값은 2입니다. 같은 자료를 kg으로 기록해도 결과는 같습니다.

scikit-learn의 StandardScaler는 훈련 열의 분산을 계산할 때 관측 수로 나눕니다. 분산이 0인 열은 나누는 배율을 1로 두므로 기본 설정에서 같은 훈련값들은 모두 0이 됩니다.

표준화가 치우친 분포를 종 모양으로 바꿔 주지는 않습니다. 큰 값 한두 개가 평균과 표준편차를 크게 바꾸는지도 확인합니다.
