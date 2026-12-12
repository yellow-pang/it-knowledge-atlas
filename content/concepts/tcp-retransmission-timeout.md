---
{
  "id": "tcp-retransmission-timeout",
  "name": "TCP 재전송 타이머",
  "aliases": [
    "Retransmission Timeout",
    "TCP RTO"
  ],
  "tags": [
    "왕복 지연",
    "시간 초과"
  ],
  "domains": [
    "network"
  ],
  "definition": "TCP의 재전송 제한 시간은 보내고도 확인받지 못한 데이터를 언제 다시 보낼지 결정하는 시간 기준입니다.",
  "summary": "최근 왕복 시간의 경향과 흔들림을 함께 반영합니다. 만료가 계속되면 다음 확인을 기다리는 시간을 늘려 재전송이 몰리는 일을 줄입니다.",
  "relations": [
    {
      "id": "round-trip-time",
      "type": "prerequisite"
    },
    {
      "id": "tcp-byte-ack",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 6298",
      "url": "https://www.rfc-editor.org/rfc/rfc6298.html",
      "scope": "2절의 SRTT와 RTTVAR에 따른 RTO 계산 및 5절의 만료 후 재전송과 지수 증가",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "제한 시간이 2초이고 다른 갱신이나 상한 적용 없이 두 번 연속 만료됐습니다. 다음 제한 시간은 얼마인가요?",
    "answer": "첫 만료 후 4초, 두 번째 만료 후 8초입니다. 이는 다음 타이머의 길이이며 전체 경과 시간과 다릅니다."
  }
}
---

두 지점에서 응답이 보통 100밀리초 만에 돌아옵니다. 한 지점은 매번 비슷하고 다른 지점은 간혹 크게 늦어집니다. 두 연결의 평균값만 보고 같은 제한 시간을 쓰면 후자에서 불필요한 재전송이 늘어날 수 있습니다.

RFC 6298은 평활한 왕복 시간인 SRTT에 여유분을 더합니다. 여유분은 시계의 시간 단위와 변동 추정치 RTTVAR의 네 배 중 큰 값입니다. 이렇게 계산한 뒤 권고하는 최소 시간도 고려합니다.

타이머가 만료되면 가장 앞선 미확인 세그먼트를 다시 보내고 다음 제한 시간을 두 배로 늘립니다. 응답이 늦었다는 사실만으로 최초 데이터가 반드시 유실됐다고 단정할 수는 없습니다. 돌아오는 확인 응답이 늦거나 사라질 수도 있습니다.
