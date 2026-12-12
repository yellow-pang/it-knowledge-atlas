---
{
  "id": "http-range-result",
  "name": "HTTP 부분 응답과 범위 오류",
  "aliases": [
    "Content-Range",
    "Partial Content",
    "Range Not Satisfiable"
  ],
  "tags": [
    "206 응답",
    "416 응답"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP의 부분 응답은 선택한 표현 중 실제로 전송한 구간을 알려 주며, 요청 범위를 만족할 수 없을 때는 416으로 응답할 수 있습니다.",
  "summary": "단일 구간의 206 응답에서 Content-Range는 시작과 끝, 알려진 전체 크기를 나타냅니다. 전체 응답이 왔을 때는 처리 방식이 달라집니다.",
  "relations": [
    {
      "id": "http-byte-range",
      "type": "prerequisite"
    },
    {
      "id": "http-status",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 9110",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html",
      "scope": "14.4절의 Content-Range 형식, 15.3.7절과 15.5.17절의 206 및 416 응답",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "단일 구간 응답에 bytes 20-29/90이 들어 있습니다. 파일 전체와 이번에 받은 부분은 각각 몇 바이트인가요?",
    "answer": "전체는 90바이트이고 이번 구간은 양 끝을 포함해 10바이트입니다."
  }
}
---

모바일 플레이어가 음원에서 800번부터 1199번까지 요청했습니다. 서버에 있는 음원이 1000바이트라면 800번부터 999번까지는 유효하므로 그 부분만 보내는 것이 가능합니다.

서버가 206과 함께 Content-Range에 bytes 800-999/1000을 보냈다면 본문으로 받은 구간은 200바이트입니다. 마지막의 1000은 전체 크기입니다. 반대로 1000번부터 요청했다면 겹치는 부분이 없어 416과 bytes */1000을 받을 수 있습니다.

200 응답으로 원래 파일 전체가 도착하는 경우도 있습니다. 이를 범위 요청에 대한 조각으로 생각해 기존 자료 끝에 덧붙이면 앞부분이 중복됩니다. 응답 상태와 실제 위치를 모두 해석하고 나서 저장 방식을 결정합니다.
