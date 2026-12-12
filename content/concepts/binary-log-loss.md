---
{
  "id": "binary-log-loss",
  "name": "이진 로그 손실",
  "aliases": [
    "Binary Log Loss",
    "Binary Cross-Entropy"
  ],
  "tags": [
    "확률 평가",
    "손실 함수"
  ],
  "domains": [
    "ai"
  ],
  "definition": "이진 로그 손실은 각 사례에서 실제 정답에 부여한 확률에 자연로그를 취하고 부호를 바꾼 값을 평균한 손실입니다.",
  "summary": "분류 결과가 같아도 틀린 답에 강한 확신을 보인 예측에는 큰 비용이 붙습니다. 작을수록 관측한 정답에 높은 확률을 할당했다는 뜻입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "logistic-regression"
    },
    {
      "type": "compare",
      "id": "f1-score"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.log_loss.html",
      "title": "scikit-learn · log_loss",
      "scope": "이진 정답에 부여한 확률의 음의 자연로그와 평균 방식 및 수치 범위 제한",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "강수 확률을 0.8로 예측했지만 비가 오지 않았습니다. 손실 계산에 사용하는 정답 확률은 얼마인가요?",
    "answer": "실제 정답은 비가 오지 않음입니다. 1에서 0.8을 뺀 0.2를 사용하므로 손실은 약 1.609입니다."
  }
}
---

장애가 실제로 발생한 한 구간에 대해 모델 A는 장애 확률을 0.2로, B는 0.01로 냈습니다. 판정 기준이 0.5라면 둘 다 장애를 놓칩니다.

실제 정답인 장애에 배정한 확률로 로그 손실을 계산하면 A는 약 1.609이고 B는 약 4.605입니다. B는 장애가 거의 없다고 강하게 확신해 더 큰 손실을 받습니다.

실제 장애가 없었던 구간이라면 정답에 준 확률은 각각 0.8과 0.99입니다. 입력으로 받은 양성 확률을 모든 행에서 그대로 로그에 넣으면 음성 행을 반대로 평가하게 됩니다.

정답에 준 확률이 0으로 가까워질수록 이론적인 손실은 한없이 커집니다. 수치 계산 도구는 로그 0을 피하려고 입력 범위를 제한할 수 있으므로 극단적인 값의 처리 방식도 살펴봅니다.
