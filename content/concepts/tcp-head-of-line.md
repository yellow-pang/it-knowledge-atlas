---
{
  "id": "tcp-head-of-line",
  "name": "TCP 순서 보장에 따른 대기",
  "aliases": [
    "Head-of-Line Blocking",
    "HOL Blocking"
  ],
  "tags": [
    "순차 전달",
    "스트림 지연"
  ],
  "domains": [
    "network"
  ],
  "definition": "TCP에서 앞쪽 바이트가 빠지면 뒤쪽 자료가 도착했어도 애플리케이션에 순서대로 전달하기 위해 기다리는 현상이 생깁니다.",
  "summary": "여러 HTTP/2 스트림이 하나의 TCP 바이트 열을 함께 쓰면 한 스트림에 해당하는 구간의 손실이 다른 스트림의 전달까지 늦출 수 있습니다.",
  "relations": [
    {
      "id": "http2-streams",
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
      "title": "IETF · RFC 9113",
      "url": "https://www.rfc-editor.org/rfc/rfc9113.html",
      "scope": "1절과 2절의 HTTP 다중화 및 TCP 차원의 대기 한계",
      "checked": "2026-12-12"
    },
    {
      "title": "IETF · RFC 9114",
      "url": "https://www.rfc-editor.org/rfc/rfc9114.html",
      "scope": "1절의 TCP 손실이 병렬 요청에 미치는 영향",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 연결에서 무관한 응답 두 개가 거의 함께 멈췄다가 재전송 직후 진행됐습니다. 왜 서버 내부 처리량만 확인하면 부족할까요?",
    "answer": "한 TCP 연결에서 앞 순서의 손실을 복구하느라 두 응답이 함께 기다렸을 수 있습니다. 애플리케이션 처리 시각과 전송 계층의 복구 시각을 비교해야 합니다."
  }
}
---

온라인 강의 화면에서 자막과 배경 이미지를 같은 HTTP/2 연결로 받습니다. 이미지 조각을 담은 TCP 세그먼트가 빠졌고 뒤이어 온 세그먼트에는 자막이 온전히 들어 있습니다.

네트워크 장치는 뒤쪽 세그먼트를 받았지만 TCP가 응용 계층에 제공하는 것은 순서가 맞는 연속 바이트입니다. 앞 구간을 복구할 때까지 뒤의 자막 프레임도 HTTP 처리기에 전달되지 못할 수 있습니다.

애플리케이션에서 자막의 처리 우선순위를 높여도 이미 빠진 TCP 구간을 건너뛰게 할 수는 없습니다. 반면 빠진 위치보다 앞에서 온전히 전달된 다른 스트림의 자료까지 되돌려 기다릴 필요는 없습니다.
