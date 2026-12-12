---
{
  "id": "js-map-keys",
  "name": "Map의 키와 삽입 순서",
  "aliases": [
    "JavaScript Map",
    "맵 키 동일성"
  ],
  "tags": [
    "JavaScript",
    "컬렉션"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트의 Map은 다양한 타입의 키에 값을 연결하고 새 키가 등록된 순서로 순회할 수 있는 컬렉션입니다.",
  "summary": "기존 키에 새 값을 저장하면 연결된 값만 바뀌고 그 키의 차례는 유지됩니다.",
  "relations": [
    {
      "id": "dictionary",
      "type": "prerequisite"
    },
    {
      "id": "js-strict-equality",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Global Objects.Map",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
      "checked": "2026-12-12",
      "scope": "Map의 키 비교와 새 키의 최초 삽입 순서에 따른 순회"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "Map에 숫자 1과 문자열 \"1\"을 키로 각각 등록하면 두 번째 등록이 첫 값을 덮을까요?",
    "answer": "두 키의 타입이 달라 별개로 등록됩니다. 두 값은 각 키로 따로 조회합니다."
  }
}
---

강의 대기자 이름을 키로, 신청 인원수를 값으로 저장합니다. new Map()으로 만든 wait에 set("윤", 2), set("김", 1), set("윤", 3)을 순서대로 적용합니다.

마지막 등록은 이미 있던 윤의 신청을 수정합니다. 따라서 wait.size는 2이고 순회하면 윤 3명, 김 1명 순서입니다. 마지막 수정 순으로 정렬된 목록을 원한다면 수정 시각 같은 별도 정보가 필요합니다.

동명이인을 구별하려고 사람 객체를 키로 바꿀 때는 같은 사람을 어떻게 찾는지도 달라집니다. {id: 8}을 키로 등록한 뒤 똑같이 생긴 객체를 새로 만들어 조회하면 일치하지 않습니다. 공통된 숫자 번호로 조회하려면 그 번호 자체를 키로 둡니다.
