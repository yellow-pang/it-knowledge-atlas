---
{
  "id": "js-object-spread",
  "name": "객체 펼치기와 얕은 복사",
  "aliases": [
    "Object spread",
    "객체 전개 구문"
  ],
  "tags": [
    "JavaScript",
    "객체 복사"
  ],
  "domains": [
    "programming"
  ],
  "definition": "객체 리터럴 안의 펼치기 구문은 대상이 직접 가진 열거 가능한 속성의 값을 새 객체에 넣습니다.",
  "summary": "설정을 합칠 때 바깥 속성은 새로 만들지만 안쪽 객체의 내용까지 독립시키지는 않습니다.",
  "relations": [
    {
      "id": "js-const",
      "type": "prerequisite"
    },
    {
      "id": "list-aliasing-copy",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Operators.Spread syntax",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
      "checked": "2026-12-12",
      "scope": "객체 속성 펼치기의 덮어쓰기 순서와 복사 깊이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서로 다른 설정 두 개에 각각 menu 객체가 있습니다. 펼치기로 합치면 앞쪽 menu의 항목까지 자동으로 합쳐질까요?",
    "answer": "뒤의 menu 값이 앞의 menu를 통째로 덮습니다. 두 메뉴의 항목을 유지하려면 그 안에서도 펼쳐 합쳐야 합니다."
  }
}
---

기본 설정 base가 {size: 12, font: {name: "고딕"}}입니다. 읽기 모드에서 글자 크기만 키우기 위해 large = {...base, size: 18}로 새 설정을 만듭니다.

size는 기본 설정에서 한 번 들어온 뒤 뒤쪽의 18로 바뀝니다. 순서를 바꿔 {size: 18, ...base}라고 쓰면 나중에 들어온 12가 남습니다. 어느 쪽이든 base.size에는 12가 그대로 있습니다.

이제 large.font.name을 "명조"로 고치면 base.font.name도 달라집니다. 두 바깥 객체가 같은 font를 참조하기 때문입니다. 글꼴도 따로 편집하려면 font 자리에서 {...base.font}로 한 번 더 복사합니다.
