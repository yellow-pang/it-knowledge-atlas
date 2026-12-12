---
{
  "id": "url-parameters",
  "name": "주소의 검색 매개변수",
  "aliases": [
    "URLSearchParams"
  ],
  "tags": [
    "브라우저 기록"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "URLSearchParams는 URL의 검색 조건을 순서 있는 이름과 값의 쌍으로 다룹니다.",
  "summary": "조건을 덧붙일 때와 교체할 때의 동작이 다릅니다. 원래 문자열을 전달하면 주소에 필요한 형식으로 인코딩할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "web-url"
    },
    {
      "type": "related",
      "id": "form-entries"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "URLSearchParams - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams",
      "checked": "2026-12-12",
      "scope": "반복되는 키와 인코딩"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "‘빨강’과 ‘파랑’을 동시에 선택하고 페이지 번호만 1로 바꿉니다. 어떤 메서드로 각각 처리할까요?",
    "answer": "비어 있는 색상 조건에 두 값을 append로 추가합니다. 페이지 번호는 set으로 기존 값을 1 하나로 교체합니다."
  }
}
---

책 검색 주소에 tag=db가 있습니다. 운영체제 책도 함께 검색하려고 append('tag', 'os')를 호출하면 tag=db와 tag=os가 차례로 남습니다. getAll('tag')로 두 선택을 복원합니다.

이번에는 필터를 ai 하나로 바꿉니다. set('tag', 'ai')는 이전에 같은 이름으로 있던 값들을 하나로 교체합니다. 화면에서 선택을 바꾸어도 과거 조건이 계속 붙는다면 두 메서드를 구별해야 합니다.

검색어가 C++이면 값 그대로 set에 줍니다. 직접 q=C++라는 검색 문자열을 조립하면 해석할 때 더하기 기호가 공백으로 바뀔 수 있습니다.
