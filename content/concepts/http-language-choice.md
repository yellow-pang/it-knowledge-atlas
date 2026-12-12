---
{
  "id": "http-language-choice",
  "name": "HTTP 언어 협상",
  "aliases": [
    "Accept-Language",
    "Content-Language"
  ],
  "tags": [
    "언어 선호",
    "지역화"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP 언어 협상은 요청자가 선호 언어를 알려 서버가 자원에 준비된 여러 언어의 표현 중 하나를 고르도록 돕는 방식입니다.",
  "summary": "요청의 언어 목록은 선호를 나타냅니다. 응답의 Content-Language는 그 표현이 주로 어떤 언어 사용자를 위한 것인지 알려 줍니다.",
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
      "scope": "12.5.4절의 언어 범위와 가중치, 8.5절의 Content-Language 의미",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "영어권 독자를 위한 일본어 교재에 일본어 예문이 많이 나옵니다. Content-Language를 정할 때 무엇을 기준으로 볼까요?",
    "answer": "본문에서 많이 쓰인 글자 수보다 의도한 독자의 언어가 기준입니다. 영어권 독자를 위한 자료라면 en으로 표시할 수 있습니다."
  }
}
---

여행 안내 페이지에 한국어와 영어가 있습니다. 브라우저가 Accept-Language에 ko, en;q=0.5를 보내면 한국어를 더 선호하고 영어도 받아들인다고 해석할 수 있습니다. 한국어 안내가 없는 지역에서는 영어가 선택될 수 있습니다.

한국어 사용자용 페이지에서 현지 지명을 외국어로 함께 적어도 Content-Language에 ko를 표시할 수 있습니다. 글 안에 등장하는 모든 단어의 언어를 목록으로 만들 필요는 없습니다.

같은 선호도를 준 언어들이 적힌 순서에 따라 모든 서버가 똑같이 선택한다고 기대하기 어렵습니다. 또한 세부 언어 목록은 개인의 환경을 드러낼 수 있습니다. 서비스가 필요한 수준의 정보와 사용자가 직접 선택한 언어 설정을 함께 고려합니다.
