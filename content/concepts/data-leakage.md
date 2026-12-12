---
{
  "id": "data-leakage",
  "name": "머신러닝 데이터 누수",
  "aliases": [
    "Data Leakage",
    "Target Leakage",
    "데이터누수"
  ],
  "tags": [
    "전처리",
    "학습 데이터",
    "scikit-learn"
  ],
  "domains": [
    "ai"
  ],
  "definition": "데이터 누수는 실제 예측 때 쓸 수 없는 정보가 학습이나 모델 선택에 섞여 평가 결과를 왜곡하는 현상입니다.",
  "summary": "테스트용 정답을 숨겼어도 전체 자료로 평균을 계산한 뒤 모델을 학습하면 테스트 자료의 성질이 훈련 과정에 들어갑니다. 평균처럼 데이터에서 구할 값은 먼저 훈련 자료 안에서 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dataset-split"
    },
    {
      "type": "related",
      "id": "features-and-labels"
    },
    {
      "type": "related",
      "id": "model-evaluation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "scikit-learn · 12. Common pitfalls and recommended practices",
      "url": "https://scikit-learn.org/stable/common_pitfalls.html",
      "checked": "2026-12-12",
      "scope": "12.2 Data leakage에서 훈련 자료만으로 전처리 규칙을 정하고 다른 집합에 적용하는 방법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "훈련 자료의 읽기 시간은 2분과 4분, 테스트 자료는 12분입니다. 읽기 시간을 퀴즈 통과 예측의 특성으로 쓰면서 평균을 빼려 합니다. 어느 평균을 써야 하며 테스트 값은 얼마로 바뀌나요? 전체 평균을 쓰면 왜 곤란할까요?",
    "answer": "훈련 평균 3분을 양쪽에서 빼므로 테스트 값은 9입니다. 전체 평균 6분을 쓰면 테스트 자료의 값이 훈련 자료를 바꾸는 데 쓰여 독립적인 평가가 어려워집니다."
  }
}
---

퀴즈를 시작하기 직전에 통과 여부를 예측합니다. 이미 끝난 읽기 시간은 쓸 수 있지만 퀴즈를 마친 뒤에 기록하는 오답 개수는 쓸 수 없습니다. 오답 개수까지 입력으로 넣어 높은 점수를 얻어도 실제 사용 시에는 그 입력이 없습니다.

정답을 직접 보지 않아도 정보가 섞일 수 있습니다. 읽기 시간이 훈련 자료에서는 2분과 4분, 테스트에서는 12분이라고 합시다. 각 시간에서 기준 평균을 빼는 전처리를 하려고 합니다.

세 값을 모두 써서 평균 6분을 구하면 훈련 자료는 −4와 −2가 됩니다. 아직 보지 않기로 한 12분이 훈련용 숫자를 바꿨습니다. 훈련 자료만 쓰면 평균은 3분이고 훈련 값은 −1과 1입니다.

테스트 자료에도 훈련 때 구한 3분을 빼서 9를 얻습니다. scikit-learn에서는 훈련 자료로 기준을 구하는 fit과 그 기준을 적용하는 transform을 구분합니다. 테스트 자료에서는 이미 정한 기준을 적용합니다.
