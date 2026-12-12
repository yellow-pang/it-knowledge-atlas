---
{
  "id": "timesfm-quantiles",
  "name": "분위수 예측과 실제 포함률",
  "aliases": [
    "quantile forecast",
    "예측 구간 포함률"
  ],
  "tags": [
    "2026 기술 실습",
    "시계열 예측 실습",
    "Star 실습",
    "스타 실습",
    "TimesFM",
    "google-research/timesfm"
  ],
  "domains": [
    "ai"
  ],
  "definition": "예측 분위수는 미래 값의 분포에서 정해진 비율에 해당하는 경곗값으로, 여러 번 예측한 뒤 실제 값이 구간 안에 든 비율을 확인할 수 있습니다.",
  "summary": "방문자 수의 중앙값이 60명이어도 붐비는 날에는 훨씬 많을 수 있습니다. 아래와 위 경계를 함께 적으면 예상 범위를 설명하기 쉽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "timesfm-horizon"
    },
    {
      "type": "prerequisite",
      "id": "sample-quantile"
    },
    {
      "type": "related",
      "id": "calibration-curve"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google Research · TimesFM",
      "url": "https://github.com/google-research/timesfm",
      "checked": "2026-12-12",
      "scope": "TimesFM 3.0 예제의 각 예측 시점별 0.1부터 0.9까지 분위수 9개"
    },
    {
      "title": "Forecasting: Principles and Practice · 5.5",
      "url": "https://otexts.com/fpp3/toolbox.html",
      "checked": "2026-12-12",
      "scope": "분포 예측과 예측 구간의 확률 해석"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "매일 10%와 90% 분위수를 기록했습니다. 30일 중 21일에 실제 값이 구간 안에 있었습니다. 목표 비율과 실제 포함률은 각각 얼마인가요?",
    "answer": "중앙 구간의 목표는 약 80%이고 실제 포함률은 21 ÷ 30 = 70%입니다. 더 많은 날짜에서 구간 폭과 함께 점검합니다."
  }
}
---

TimesFM 3.0의 예제는 예측 시점마다 10%부터 90%까지 열 등분 경계 아홉 개를 반환합니다. 가령 내일 오후 2시의 10%, 50%, 90% 분위수가 차례로 40명, 60명, 95명이라고 합시다.

연속적인 예측 분포를 가정하면 40명에서 95명까지는 가운데 약 80%에 해당합니다. 위아래 10%씩을 제외한 결과입니다. 사람 수처럼 정수로 관측하면 경계값에 사람이 몰려 비율이 달라질 수 있습니다.

매일 전날에 같은 시간대를 예측해 20번 중 14번만 실제 값이 해당 날짜의 구간에 들었다면 경험적 포함률은 70%입니다. 예측 구간의 목표 비율과 관측 결과를 구분합니다.

너무 넓은 구간은 거의 모든 날을 포함해도 근무 인원을 정하는 데 도움이 적습니다. 같은 예측 길이에서 포함률과 구간 폭을 함께 살피세요.
