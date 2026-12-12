---
{
  "id": "min-max-scaling",
  "name": "최솟값과 최댓값을 이용한 변환",
  "aliases": [
    "Min-Max Scaling",
    "MinMaxScaler"
  ],
  "tags": [
    "전처리",
    "스케일링"
  ],
  "domains": [
    "ai"
  ],
  "definition": "최소·최대 스케일링은 훈련 자료에서 구한 최솟값과 최댓값을 기준으로 한 열의 값을 지정한 구간에 선형으로 옮기는 방법입니다.",
  "summary": "훈련값을 0과 1 사이에 두어도 이후 입력이 그 범위를 벗어날 수 있습니다. 값의 범위를 강제로 자를 때는 어떤 정보가 사라지는지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "data-range-width"
    },
    {
      "type": "prerequisite",
      "id": "features-and-labels"
    },
    {
      "type": "compare",
      "id": "feature-standardization"
    },
    {
      "type": "related",
      "id": "data-leakage"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.MinMaxScaler.html",
      "title": "scikit-learn · MinMaxScaler",
      "scope": "훈련 범위를 목표 구간에 선형 대응하는 계산과 clip 옵션의 영향",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "훈련에서 최단 배송이 2일, 최장이 6일입니다. 제한 없이 0부터 1로 맞춘 모델에 하루 배송 기록을 넣으면 얼마일까요?",
    "answer": "1에서 2를 빼고 4로 나누면 -0.25입니다. 기준보다 짧은 배송이 들어왔다는 뜻이므로 실제 특급 배송인지 기록 오류인지 원자료를 확인합니다."
  }
}
---

한 달 동안 측정한 실내 습도가 30%에서 70% 사이였습니다. 이 범위를 0에서 1로 옮기려면 각 값에서 30을 빼고 원래 폭인 40으로 나눕니다.

훈련 때 습도 50%는 0.5가 됩니다. 다음 달에 80%를 관측하고 같은 변환식을 쓰면 50을 40으로 나눈 1.25입니다. 계산 오류가 없어도 1을 넘을 수 있습니다.

scikit-learn의 MinMaxScaler에서 clip=True를 쓰면 새 값도 정해 둔 끝점으로 제한할 수 있습니다. 이 경우 80%와 90%가 모두 1로 바뀌어 어느 날 더 습했는지 변환 결과만으로 알 수 없습니다.

최댓값이 센서 오류 때문에 과도하게 크면 정상적인 값들이 좁은 구간에 모입니다. 범위를 정하기 전에 원래 단위의 극단값과 관측 조건을 점검합니다.
