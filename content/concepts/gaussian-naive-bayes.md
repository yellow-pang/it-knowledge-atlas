---
{
  "id": "gaussian-naive-bayes",
  "name": "가우시안 나이브 베이즈",
  "aliases": [
    "Gaussian Naive Bayes",
    "GaussianNB"
  ],
  "tags": [
    "지도학습",
    "확률 분류"
  ],
  "domains": [
    "ai"
  ],
  "definition": "가우시안 나이브 베이즈는 범주별로 각 수치 특성이 정규분포를 따르고 범주를 알면 특성들이 서로 독립이라고 가정하는 확률 분류기입니다.",
  "summary": "범주가 원래 얼마나 자주 나타나는지와 각 측정값이 해당 범주에서 얼마나 그럴듯한지를 결합합니다. 같은 정보를 표현한 열이 반복되면 근거가 중복될 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "classification"
    },
    {
      "type": "prerequisite",
      "id": "bayes-theorem"
    },
    {
      "type": "compare",
      "id": "knn-classification"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/naive_bayes.html",
      "title": "scikit-learn · Naive Bayes",
      "scope": "범주가 주어졌을 때 특성의 조건부 독립과 정규분포 가정",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.naive_bayes.GaussianNB.html",
      "title": "scikit-learn · GaussianNB",
      "scope": "GaussianNB가 특성별로 추정하는 평균과 분산",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 부품의 길이를 mm로 기록한 열과 cm로 기록한 열을 모두 넣었습니다. 조건부 독립 가정이 어려운 이유는 무엇인가요?",
    "answer": "규격을 알고 나서도 한 열을 보면 다른 열의 값을 정확히 계산할 수 있습니다. 중복 열 하나를 제외하고 검증 결과를 비교합니다."
  }
}
---

두 규격의 봉투를 무게로 구분합니다. 작은 규격의 훈련 무게는 9g과 11g이고 큰 규격은 19g과 21g입니다. 평균은 10g과 20g이며 각 규격 안에서 퍼진 정도는 같습니다.

두 규격의 사전확률이 같은 경우 12g을 관측했다면 평균이 10g인 분포에서 관측 밀도가 더 높아 작은 규격으로 분류합니다. 분산이나 사전확률이 다르면 평균과의 거리만으로 답을 정하기 어렵습니다.

두께도 측정했다면 각 규격 안에서 무게와 두께의 밀도를 따로 구해 곱하고 사전확률을 반영합니다. 범주가 주어진 뒤에도 두 값이 강하게 함께 움직인다면 이 곱이 근거를 과장할 수 있습니다.

특히 무게를 g과 kg 두 열로 모두 넣으면 같은 측정을 두 번 반영하게 됩니다. 분류 정답률과 함께 예측 확률이 실제 빈도에 맞는지도 확인합니다.
