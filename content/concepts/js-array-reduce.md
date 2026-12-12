---
{
  "id": "js-array-reduce",
  "name": "배열 누적과 초깃값",
  "aliases": [
    "Array.prototype.reduce",
    "자바스크립트 배열 누산"
  ],
  "tags": [
    "JavaScript",
    "배열 집계"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 배열의 reduce는 직전 계산 결과와 이번 항목을 함수에 전달해 마지막 결과 하나를 얻는 메서드입니다.",
  "summary": "누적 계산이 출발할 값과 입력이 비었을 때의 결과를 함께 정하면 경계 상황을 설명하기 쉽습니다.",
  "relations": [
    {
      "id": "js-array-map",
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
      "title": "MDN JavaScript · Array.reduce",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
      "checked": "2026-12-12",
      "scope": "초깃값 제공 여부에 따른 누산기의 시작 위치와 빈 배열의 예외"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "배열 [7]에 곱셈 함수를 주었습니다. 초깃값 없이 호출했을 때와 2로 지정했을 때 함수는 몇 번 호출될까요?",
    "answer": "생략하면 7이 누산기에 바로 들어가 호출은 0번입니다. 2를 주면 2와 7로 한 번 호출해 14를 얻습니다."
  }
}
---

처음 잔액이 100이고 오늘의 입출금 내역은 [30, -20, 5]입니다. changes.reduce((balance, n) => balance + n, 100)으로 마감 잔액을 구합니다.

첫 번째 호출은 100과 30을 받아 130을 내놓습니다. 다음에는 그 130에 -20을 더해 110을 만들고 마지막에는 115가 됩니다. 내역이 하나도 없으면 콜백이 실행되지 않아 100이 그대로 돌아옵니다.

초깃값을 빼면 첫 항목 30으로 시작해 두 번째 항목부터 더하므로 결과는 증감분 15입니다. 이 방식에서는 빈 배열에 출발점이 없어 TypeError가 납니다. 어떤 합계를 뜻하는지 먼저 정해야 합니다.
