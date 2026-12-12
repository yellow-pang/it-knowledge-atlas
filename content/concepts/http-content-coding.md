---
{
  "id": "http-content-coding",
  "name": "HTTP 본문 압축 협상",
  "aliases": [
    "Accept-Encoding",
    "Content-Encoding"
  ],
  "tags": [
    "콘텐츠 코딩",
    "압축 해제"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP의 본문 압축 협상은 클라이언트가 풀 수 있는 코딩을 알리고 서버가 실제 표현에 적용한 코딩을 응답에 표시하는 과정입니다.",
  "summary": "Accept-Encoding은 요청자가 지원하는 방식을, Content-Encoding은 서버가 적용한 방식을 알려 줍니다. 압축을 풀어 얻을 자료의 종류는 Content-Type에서 확인합니다.",
  "relations": [
    {
      "id": "http-message",
      "type": "prerequisite"
    },
    {
      "id": "http-accept-media",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 9110",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html",
      "scope": "8.4절의 콘텐츠 코딩 적용 순서와 12.5.3절의 identity 및 선호도 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서버가 먼저 코딩 A를, 그 결과에 코딩 B를 적용했습니다. 응답에 A, B라고 적혀 있다면 어떤 순서로 복원해야 할까요?",
    "answer": "가장 바깥에 적용한 B를 먼저 풀고 이어서 A를 풀어야 원래 자료를 얻습니다."
  }
}
---

버스 노선 앱이 큰 JSON 파일을 받습니다. 요청의 Accept-Encoding에 gzip을 적고 응답에 Content-Encoding이 gzip, Content-Type이 application/json으로 왔다면 먼저 압축을 풀어야 JSON으로 해석할 수 있습니다.

서버가 같은 파일을 압축 없이 보내는 경우도 있습니다. 요청에서 코딩을 적용하지 않은 표현을 뜻하는 identity가 허용돼 있다면 가능합니다. gzip을 지원한다고 알렸다는 사실만으로 모든 응답에 압축 해제를 시도하면 오류가 납니다.

라이브러리가 압축을 자동으로 푸는지도 확인합니다. 여러 코딩을 적용했다면 응답 필드에는 적용한 순서대로 적기 때문에 복원할 때는 거꾸로 풉니다. 전송된 바이트 수와 복원한 자료의 크기도 달라질 수 있습니다.
