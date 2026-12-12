---
{
  "id": "http-shared-lifetime",
  "name": "HTTP 공유 캐시의 수명 설정",
  "aliases": [
    "s-maxage",
    "Shared Cache Freshness"
  ],
  "tags": [
    "개인 캐시",
    "공유 캐시"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP의 s-maxage는 여러 요청자가 함께 쓰는 공유 캐시에 별도로 지정하는 신선도 수명입니다.",
  "summary": "같은 응답도 브라우저와 공용 전달 서버에서 서로 다른 기간 동안 신선할 수 있습니다. 응답을 공동으로 보관해도 되는지부터 구분합니다.",
  "relations": [
    {
      "id": "http-response-age",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 9111",
      "url": "https://www.rfc-editor.org/rfc/rfc9111.html",
      "scope": "4.2.1절의 수명 우선순위와 5.2.2절 private, max-age, s-maxage 지시",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "공개 안내문의 max-age는 600이고 s-maxage는 60입니다. 현재 나이 90초인 같은 응답을 두 캐시는 어떻게 판단할까요?",
    "answer": "다른 제약이 없다면 개인 캐시에서는 신선하지만 공유 캐시에서는 신선하지 않습니다. 공유 캐시의 수명을 더 짧게 정할 수도 있습니다."
  }
}
---

공개 강좌 목록은 여러 학생이 짧은 시간에 반복해서 엽니다. 학교는 브라우저에서 30초, 학교 앞단의 공유 캐시에서는 180초 동안 목록을 재사용하도록 응답에 max-age=30과 s-maxage=180을 넣었습니다.

현재 나이가 50초라면 개인 캐시에서 이 응답은 이미 신선하지 않습니다. 공유 캐시는 s-maxage를 우선 적용하므로 다른 제약이 없다면 여전히 신선합니다. 두 값을 합쳐 210초 동안 쓰는 방식은 아닙니다.

개인별 수강 신청 결과까지 같은 규칙으로 처리하면 안 됩니다. 공유 저장을 허용하지 않으려면 별도 필드 지정이 없는 private 같은 지시를 검토합니다. 수명을 짧게 정하는 것만으로는 여러 사람의 자료가 섞이는 일을 막지 못합니다.
