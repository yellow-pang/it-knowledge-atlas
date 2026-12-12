---
{
  "id": "http-response-vary",
  "name": "HTTP 캐시의 표현 구분",
  "aliases": [
    "Vary 헤더",
    "캐시 변형 선택"
  ],
  "tags": [
    "언어별 캐시",
    "요청 필드"
  ],
  "domains": [
    "network"
  ],
  "definition": "Vary는 같은 주소의 저장된 응답을 다시 쓸 때 어떤 요청 필드들을 추가로 비교해야 하는지 알려 주는 HTTP 응답 필드입니다.",
  "summary": "같은 주소에서도 요청 언어나 압축 방식에 따라 표현이 달라질 수 있습니다. 캐시는 저장할 당시 요청과 새 요청을 비교해 알맞은 사본을 고릅니다.",
  "relations": [
    {
      "id": "http-cache",
      "type": "prerequisite"
    },
    {
      "id": "http-language-choice",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 9111",
      "url": "https://www.rfc-editor.org/rfc/rfc9111.html",
      "scope": "4.1절에서 Vary에 명시된 요청 필드 비교와 별표 처리",
      "checked": "2026-12-12"
    },
    {
      "title": "IETF · RFC 9110",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html",
      "scope": "12.5.5절의 응답 선택에 관여한 요청 필드",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 주소에서 압축 여부만 요청마다 바뀝니다. 캐시가 압축을 못 푸는 단말에 압축본을 주지 않도록 어떤 요청 필드를 구별할까요?",
    "answer": "응답의 Vary에 Accept-Encoding을 지정해 요청자가 지원하는 코딩을 비교하도록 합니다."
  }
}
---

여행 안내 사이트에 한국어로 접속한 첫 손님이 한국어 공지를 받았습니다. 다음 손님은 영어를 선호합니다. 공지 주소가 같다는 이유만으로 첫 응답을 그대로 돌려주면 두 번째 손님도 한국어만 보게 됩니다.

서버가 Vary에 Accept-Language를 지정하면 캐시는 저장했던 응답을 요청할 때의 언어 필드와 이번 요청의 언어 필드를 비교합니다. 일치하지 않으면 다른 사본을 찾거나 원 서버에 적절한 표현을 요청해야 합니다.

결과 선택에 영향을 주지 않는 필드까지 많이 넣으면 같은 내용을 여러 벌 보관해 재사용 기회가 줄 수 있습니다. Vary에 별표를 쓴 응답은 캐시가 요청 필드 비교만으로 일치한다고 판단할 수 없습니다.
