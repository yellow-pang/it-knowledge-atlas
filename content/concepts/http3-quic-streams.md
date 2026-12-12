---
{
  "id": "http3-quic-streams",
  "name": "HTTP/3의 QUIC 스트림",
  "aliases": [
    "HTTP/3",
    "QUIC Stream"
  ],
  "tags": [
    "독립 전달",
    "다중화"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP/3는 QUIC 연결에서 요청과 응답마다 양방향 스트림을 사용해 각 스트림의 바이트 순서를 따로 관리합니다.",
  "summary": "한 스트림의 빈 구간이 다른 스트림의 전달까지 반드시 막지는 않습니다. 다만 같은 연결의 혼잡 상태와 애플리케이션 의존성은 여전히 영향을 줍니다.",
  "relations": [
    {
      "id": "tcp-head-of-line",
      "type": "prerequisite"
    },
    {
      "id": "udp",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 9114",
      "url": "https://www.rfc-editor.org/rfc/rfc9114.html",
      "scope": "1절과 4.1절의 요청별 양방향 QUIC 스트림 매핑",
      "checked": "2026-12-12"
    },
    {
      "title": "IETF · RFC 9000",
      "url": "https://www.rfc-editor.org/rfc/rfc9000.html",
      "scope": "2절의 스트림별 순서 및 스트림 간 순서 보장 범위",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 스트림에서 파일 앞부분만 잃었습니다. HTTP/3를 사용하면 그 스트림의 뒷부분부터 순서를 무시하고 읽을 수 있을까요?",
    "answer": "같은 스트림 안에서는 순서가 유지됩니다. 독립적으로 진행할 수 있는 대상은 필요한 데이터가 갖춰진 다른 스트림입니다."
  }
}
---

여행 앱이 숙소 사진과 가격표를 각각 다른 HTTP/3 요청으로 받습니다. 유실된 패킷에는 사진 스트림의 일부만 있었고 가격표 스트림에 필요한 데이터는 모두 도착했다고 가정합니다.

QUIC은 각 스트림 안에서 바이트 위치를 추적합니다. 사진의 빈 곳을 복구하는 동안에도 가격표는 자체 순서가 갖춰져 있고 해석에 필요한 정보가 있다면 앱까지 전달할 수 있습니다. 사진 스트림 내부에서는 여전히 순서를 지켜야 합니다.

하나의 패킷에 여러 스트림의 조각이 함께 있었다면 손실도 여러 스트림에 걸칠 수 있습니다. 연결의 혼잡 제어 때문에 다른 전송이 느려질 수도 있습니다. 모든 지연이 사라진다고 보기보다는 어떤 순서 제약이 풀렸는지를 구분합니다.
