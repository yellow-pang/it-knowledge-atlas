---
{
  "id": "url-resolution",
  "name": "상대 주소 해석",
  "aliases": [
    "URL constructor"
  ],
  "tags": [
    "브라우저 기록"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "상대 주소 해석은 기준 URL과 상대 참조를 결합해 실제 이동할 절대 주소를 구하는 과정입니다.",
  "summary": "기준 경로 끝의 슬래시가 같은 출처 안에서 어느 디렉터리를 기준으로 삼을지 바꿉니다. 문자열을 그대로 이어 붙이면 결과가 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "web-url"
    },
    {
      "type": "prerequisite",
      "id": "html-link"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "URL: URL() constructor - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/URL/URL",
      "checked": "2026-12-12",
      "scope": "기준 경로와 상대 참조"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "기준 경로가 /a/b/c/일 때 ../x와 /x는 각각 어디로 연결될까요?",
    "answer": "../x는 한 단계 위로 가서 /a/b/x가 됩니다. /x는 경로의 처음부터 다시 지정하므로 /x입니다."
  }
}
---

학교 사이트에서 현재 주소의 경로가 /class/week1입니다. 링크를 notes로 적었습니다. 브라우저는 마지막 슬래시까지인 /class/를 기준으로 삼아 /class/notes를 찾습니다.

기준 경로가 /class/week1/이라면 week1까지 디렉터리로 남습니다. 같은 링크의 결과가 /class/week1/notes가 됩니다. 참조 자체가 /notes로 시작하면 두 경우 모두 출처의 루트에서 시작합니다.

주소를 계산할 때 new URL('notes', base)처럼 전체 기준 주소를 전달해 결과를 확인합니다. 이 계산만으로 대상 페이지가 존재하거나 접근 가능한지 알 수는 없습니다.
