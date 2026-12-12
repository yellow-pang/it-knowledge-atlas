---
{
  "id": "timesfm-covariates",
  "name": "예측 시점에 알 수 있는 보조 변수",
  "aliases": [
    "공변량",
    "covariates",
    "미래 정보 누출"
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
  "definition": "시계열의 보조 변수는 예측 대상과 함께 주는 정보로, 예측하는 순간에 미래 값까지 알 수 있는지 구분해야 합니다.",
  "summary": "내일의 공휴일 여부는 오늘 알 수 있습니다. 내일 실제로 내릴 비의 양은 내일이 지나야 확인할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "timesfm-horizon"
    },
    {
      "type": "related",
      "id": "data-leakage"
    },
    {
      "type": "related",
      "id": "asof-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google Research · TimesFM",
      "url": "https://github.com/google-research/timesfm",
      "checked": "2026-12-12",
      "scope": "TimesFM 3.0의 과거 전용 및 과거와 미래에 모두 주어지는 동적 공변량 구분"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "월요일 오후 6시에 화요일 수요를 예측합니다. 확정된 휴관 일정, 월요일 정오 예보, 화요일 실제 기온 중 무엇을 사용할 수 있나요?",
    "answer": "확정된 일정과 월요일 정오에 발표된 예보는 사용할 수 있습니다. 화요일 실제 기온은 기준 시점에 몰랐으므로 넣으면 미래 정보가 새어 들어갑니다."
  }
}
---

오늘 밤 10시에 내일의 열람실 방문자 수를 예측합니다. 이번 주의 방문자 기록 외에도 운영 일정과 강수량을 함께 고려해 봅시다.

TimesFM 3.0은 과거에만 관측한 보조 변수와 예측할 기간까지 값을 줄 수 있는 보조 변수를 구분합니다. 확정된 개관 일정은 내일까지 넣을 수 있지만 실제 강수량은 오늘 밤까지 관측한 범위만 넣습니다.

내일의 일기 예보를 쓰려면 발표 시각을 기록해야 합니다. 내일 아침에 수정한 예보로 어젯밤의 예측을 시험하면 당시에는 없던 정보가 들어갑니다.

과거 시험을 할 때도 각 기준 시각에 공개됐던 예보만 골라야 합니다. 발표 이력이 없다면 해당 변수를 뺀 결과를 기준으로 삼고 한계를 기록합니다.
