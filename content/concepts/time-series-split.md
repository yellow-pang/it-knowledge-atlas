---
{
  "id": "time-series-split",
  "name": "과거에서 미래로 검증 구간 옮기기",
  "aliases": [
    "Time Series Split",
    "TimeSeriesSplit"
  ],
  "tags": [
    "시계열",
    "모델 검증"
  ],
  "domains": [
    "ai"
  ],
  "definition": "시계열 교차 검증은 과거 자료로 학습하고 그보다 뒤의 구간을 평가한 뒤 기준 시각을 앞으로 옮기며 같은 절차를 반복하는 방법입니다.",
  "summary": "미래의 판매 정보가 과거 수요 예측에 쓰이면 실제보다 쉬운 문제가 됩니다. 예측 당시 확인할 수 있는 정보와 정답이 확정되는 시점을 기준으로 경계를 정합니다.",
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
      "type": "related",
      "id": "rolling-window"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html",
      "title": "scikit-learn · TimeSeriesSplit",
      "scope": "훈련 구간 확대와 test_size 및 gap의 표본 수 기준 및 동일 간격 가정",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "금요일 다음 기록이 월요일인 자료에서 검증을 월요일에 시작하고 gap=1을 주면 어떤 자료가 빠질까요?",
    "answer": "검증 직전 관측인 금요일 행이 훈련에서 빠집니다. 달력상 하루인 일요일을 가리키지 않으므로 실제 지연 시간에 맞는지 확인합니다."
  },
  "comparisonTable": {
    "caption": "관측을 나누는 기준",
    "columns": [
      "평가하려는 상황",
      "분할할 때 지킬 조건"
    ],
    "rows": [
      [
        "희귀 범주도 포함해 평가",
        "범주 비율을 최대한 유지"
      ],
      [
        "처음 보는 이용자 예측",
        "이용자 단위로 분리"
      ],
      [
        "다음 기간 예측",
        "훈련 뒤에 검증을 배치"
      ]
    ]
  }
}
---

매일 기록한 방문자 수가 1일부터 8일까지 있습니다. scikit-learn의 TimeSeriesSplit에서 검증 구간을 세 개로 두고 매회 이틀씩 평가합니다.

첫 회에는 1일과 2일로 학습해 3일과 4일을 예측합니다. 다음에는 4일까지 학습해 5일과 6일을 평가합니다. 마지막에는 6일까지의 기록으로 7일과 8일을 평가합니다.

전날 집계가 아직 확정되지 않는다면 gap=1로 훈련 구간 끝의 기록 하나를 제외할 수 있습니다. 예를 들어 마지막 검증에서는 6일을 빼고 5일까지 학습합니다.

여기서 간격은 행 수로 주어집니다. 주말이 빠진 표라면 두 행이 언제나 이틀을 뜻하지 않습니다. 같은 기간의 성능을 비교하려면 먼저 시간 간격과 누락일을 확인합니다.
