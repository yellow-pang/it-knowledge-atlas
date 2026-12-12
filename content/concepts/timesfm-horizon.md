---
{
  "id": "timesfm-horizon",
  "name": "TimesFM 3.0의 예측 길이와 다변량 입력",
  "aliases": [
    "TimesFM 3.0",
    "forecast horizon",
    "시계열 파운데이션 모델"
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
  "definition": "예측 길이는 마지막으로 관측한 시점 다음부터 미래 값을 몇 단계까지 구할지 정한 수입니다.",
  "summary": "같은 24단계도 한 시간 간격 자료에서는 하루, 하루 간격 자료에서는 24일입니다. 예측할 항목 수와 시간 길이를 별도로 적습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "time-series-split"
    },
    {
      "type": "related",
      "id": "time-resampling"
    },
    {
      "type": "related",
      "id": "autoregressive-model"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google Research · TimesFM",
      "url": "https://github.com/google-research/timesfm",
      "checked": "2026-12-12",
      "scope": "TimesFM 3.0의 단일·다변량 시계열 예측과 horizon 예시"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "30분 단위로 기록한 세 방의 다음 6시간을 각각 예측합니다. 예측 길이와 필요한 점 예측값의 수는 얼마인가요?",
    "answer": "방마다 12단계를 예측하므로 총 36개입니다. 마지막 6시간으로 시험한다면 그동안의 실제 방문자 수는 입력에서 제외합니다."
  }
}
---

두 열람실의 시간별 방문자 수를 7일 동안 모았습니다. 빠진 시간이 없고 한 시간마다 한 번씩 기록했다면 각 열에 관측값이 168개 있습니다.

다음 날의 시간별 방문자 수를 알고 싶다면 예측 길이인 horizon을 24로 둡니다. 열람실마다 24개씩 총 48개의 값을 예상합니다. 두 방의 자료를 더해 건물 전체만 예측하면 방별 혼잡도는 알 수 없습니다.

TimesFM 3.0에서는 여러 시계열을 한 묶음의 변수로 함께 다룰 수 있습니다. 다른 방의 방문 추세가 도움을 주는지는 같은 날을 대상으로 따로 예측한 결과와 비교해 보세요.

마지막 하루를 시험에 쓰려면 그날의 방문 기록을 입력에서 빼야 합니다. 여러 날짜로 기준 시점을 옮겨 가며 전날 같은 시간 값을 그대로 쓰는 방법보다 오차가 줄어드는지 확인합니다.
