---
{
  "id": "js-array-find",
  "name": "배열에서 첫 일치 값 찾기",
  "aliases": [
    "Array.prototype.find",
    "자바스크립트 find"
  ],
  "tags": [
    "JavaScript",
    "배열 탐색"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 배열의 find는 앞에서부터 조건을 검사하고 처음으로 통과한 값을 반환합니다.",
  "summary": "후보가 여러 개라면 항목을 배열한 순서가 선택 기준의 일부가 됩니다.",
  "relations": [
    {
      "id": "linear-search",
      "type": "prerequisite"
    },
    {
      "id": "js-array-filter",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Array.find",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find",
      "checked": "2026-12-12",
      "scope": "인덱스 순서의 첫 일치 항목 반환과 실패 시 undefined"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[3, 0, -2]에서 find(x => x <= 0)을 호출한 값을 그대로 if에 넣으면 어떤 문제가 있나요?",
    "answer": "찾은 값은 0입니다. 0이 거짓으로 평가되므로 조건문에서 일치 값을 찾지 못한 것처럼 처리할 수 있습니다."
  }
}
---

잔여 좌석이 [2, 8, 5]인 세 공연 중 다섯 명이 함께 볼 수 있는 공연을 찾습니다. seats.find(n => n >= 5)를 실행하면 첫 값 2를 건너뛰고 8에서 멈춥니다. 뒤의 5는 조건을 만족하지만 확인하지 않습니다.

신청 인원이 딱 들어가는 가장 작은 공연장을 고르는 문제라면 결과가 달라야 합니다. 후보를 좌석 수가 적은 순서로 배치했는지, 아니면 전체 후보의 수를 비교해야 하는지 살펴봅니다.

열 명이 가면 어느 항목도 통과하지 않아 undefined가 나옵니다. 배열에 undefined 자체가 정당한 값으로 들어 있다면 이 반환값만 보고 탐색 실패를 단정할 수 없습니다.
