---
{
  "id": "calibration-curve",
  "name": "예측 확률의 보정 곡선",
  "aliases": [
    "Calibration Curve",
    "Reliability Diagram"
  ],
  "tags": [
    "확률 평가",
    "시각화"
  ],
  "domains": [
    "ai"
  ],
  "definition": "확률 보정 곡선은 비슷한 예측 확률을 받은 사례를 묶어 가로축에 평균 예측 확률을, 세로축에 실제 양성 비율을 그린 그림입니다.",
  "summary": "예측이 70%인 경우가 많다면 비슷한 경우를 모았을 때 실제로도 열 건 중 일곱 건가량 일어나는지 확인할 수 있습니다. 확률을 행동의 기준으로 쓸 때 유용합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "binary-brier-score"
    },
    {
      "type": "related",
      "id": "fixed-bin-cut"
    },
    {
      "type": "related",
      "id": "roc-auc"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.calibration.calibration_curve.html",
      "title": "scikit-learn · calibration_curve",
      "scope": "예측 확률 구간별 실제 양성 비율과 평균 예측 확률 및 빈 구간 처리",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/calibration.html",
      "title": "scikit-learn · Probability calibration",
      "scope": "신뢰도 그림과 보정 상태의 해석",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "평균 예측 확률 0.2인 묶음에서 10건 중 4건이 양성입니다. 이 점은 어디에 놓이고 무엇을 주의해야 할까요?",
    "answer": "가로 0.2, 세로 0.4로 대각선 위입니다. 해당 묶음에서 확률을 낮게 냈지만 열 건뿐이므로 표본 변동을 고려해 더 많은 자료에서도 확인해야 합니다."
  }
}
---

택배가 늦을 확률을 예측한 검증 자료에서 0.6 이상 0.8 미만인 배송을 100건 모았습니다. 이들의 평균 예측 확률은 0.7인데 실제로는 50건이 늦었습니다.

가로 위치 0.7, 세로 위치 0.5에 점을 찍습니다. 예측과 관측이 일치하는 대각선 아래에 있으므로 이 구간에서 지연 가능성을 실제보다 높게 본 셈입니다.

구간을 아주 잘게 나누면 한 칸에 몇 건만 남아 관측 비율이 크게 흔들릴 수 있습니다. 지나치게 넓히면 일부 과대 예측과 과소 예측이 한데 섞여 차이가 작아 보입니다. 각 점의 표본 수도 함께 봅니다.

모든 주문에 전체 지연율 하나만 부여하면 그 한 점은 대각선에 놓일 수도 있습니다. 개별 주문의 위험 순서를 잘 구분하는지는 별도 평가가 필요합니다.
