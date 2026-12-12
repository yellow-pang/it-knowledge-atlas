---
{
  "id": "retry-backoff-jitter",
  "name": "지수 백오프와 지터",
  "aliases": [
    "Exponential Backoff",
    "Jitter",
    "재시도 간격",
    "재시도 지연",
    "Full Jitter"
  ],
  "tags": [
    "임시 장애",
    "지연 상한",
    "재시도 횟수"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "지수 백오프는 거듭 실패할 때 재시도 대기 시간을 일정 배수로 늘리는 방법이고, 지터는 여러 요청이 한꺼번에 몰리지 않도록 대기 시간에 무작위 차이를 주는 방법입니다.",
  "summary": "모든 앱이 동시에 실패한 뒤 똑같이 1초를 기다리면 다음 요청도 동시에 도착하기 쉽습니다. 기다릴 수 있는 범위는 점차 넓히고 실제 대기 시간은 각자 다르게 정할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "request-timeout"
    },
    {
      "type": "related",
      "id": "http-idempotency"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Amazon Builders’ Library · Timeouts, retries, and backoff with jitter",
      "url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
      "checked": "2026-12-12",
      "scope": "Retries and backoff와 Jitter 절의 재시도 조건, 최대 대기 시간과 재시도 제한"
    },
    {
      "title": "AWS Architecture Blog · Exponential Backoff and Jitter",
      "url": "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/",
      "checked": "2026-12-12",
      "scope": "지수 백오프만 적용한 경우의 요청 집중과 Full Jitter의 무작위 대기 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "첫 재시도 전 대기 상한이 100밀리초이고 매번 두 배로 늘리되 300밀리초를 넘기지 않습니다. 재시도는 최대 세 번입니다. 각 상한과 최초 요청을 포함한 최대 시도 횟수를 구하고, 매번 0부터 해당 상한 사이에서 무작위로 기다리는 이유를 말해 보세요.",
    "answer": "상한은 100, 200, 300밀리초이며 최초 한 번과 재시도 세 번을 합해 최대 네 번입니다. 동시에 실패한 앱들의 다음 요청이 같은 순간에 몰릴 가능성을 낮추려고 실제 대기를 흩어 놓습니다."
  }
}
---

천 명이 같은 시간에 공연 일정을 조회하다 일시적인 오류를 만났습니다. 모두 즉시 다시 조회하면 복구를 시작한 서버가 한꺼번에 천 건을 더 받을 수 있습니다.

첫 실패 뒤에는 1초, 다음 실패 뒤에는 2초, 그다음에는 4초를 기다립니다. 이렇게 대기를 일정 배수로 늘리면 연속 요청 사이에 서버가 회복할 여유를 줄 수 있습니다.

하지만 천 명의 앱이 모두 같은 시각에 실패하고 같은 규칙을 쓴다면 재시도도 같은 시각에 몰립니다. 각 대기 시간을 0에서 해당 단계 상한 사이에서 임의로 뽑는 풀 지터를 적용해 봅니다.

두 번째 재시도 전 상한은 2초입니다. 한 앱은 0.3초를, 다른 앱은 1.6초를 기다릴 수 있습니다. 상한을 늘려도 실제로 뽑은 대기가 매번 길어지는 것은 아닙니다.

무작정 오래 반복하면 기다리는 사람과 서버 모두에게 부담입니다. 최대 대기 시간과 시도 횟수를 제한합니다. 입력 형식이 틀린 요청은 먼저 내용을 고치고, 중복 저장 위험이 있는 요청은 반복해도 안전한지 확인해야 합니다.
