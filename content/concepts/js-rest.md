---
{
  "id": "js-rest",
  "name": "함수의 나머지 매개변수",
  "aliases": [
    "JavaScript rest parameters",
    "나머지 인수 배열"
  ],
  "tags": [
    "JavaScript",
    "함수 인수"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트의 나머지 매개변수는 앞의 매개변수에 배정하고 남은 인수를 하나의 배열로 모읍니다.",
  "summary": "필수 항목 뒤에 선택 항목이 몇 개나 올지 모를 때 개별 인수로 넘긴 값의 범위를 정해 줍니다.",
  "relations": [
    {
      "id": "function-parameters-return",
      "type": "prerequisite"
    },
    {
      "id": "js-array-map",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Functions.rest parameters",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters",
      "checked": "2026-12-12",
      "scope": "마지막 매개변수에 나머지 인수를 배열로 모으는 규칙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "함수 log(level, ...messages)에 log(\"경고\", 0, false)를 전달했습니다. messages의 길이는 얼마일까요?",
    "answer": "2입니다. 0과 false는 둘 다 실제로 전달한 인수라서 배열에 남습니다."
  }
}
---

사진첩 제목 하나와 사진 이름을 여럿 받아 목록을 만드는 함수에 album(title, ...photos)라는 매개변수 구성을 씁니다. album("여행", "산", "강")을 호출하면 title은 "여행"이고 photos는 ["산", "강"]입니다.

photos는 배열이어서 map으로 각 이름에 확장자를 붙일 수 있습니다. album("여행")처럼 제목만 넘겨도 빈 배열이 생겨 같은 코드를 실행할 수 있습니다.

사진 목록을 이미 배열로 갖고 있다면 호출할 때도 살펴야 합니다. album("여행", names)는 배열 자체를 인수 하나로 건네므로 photos 안에 배열이 한 겹 더 생깁니다. 항목을 각각 전달하려면 album("여행", ...names)로 펼칩니다.
