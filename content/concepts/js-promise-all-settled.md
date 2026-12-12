---
{
  "id": "js-promise-all-settled",
  "name": "모든 작업의 개별 결과 수집",
  "aliases": [
    "Promise.allSettled",
    "프로미스 결과별 상태"
  ],
  "tags": [
    "JavaScript",
    "비동기 조합"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Promise.allSettled는 입력한 프로미스 각각의 성공과 실패가 모두 정해지면 그 결과를 차례대로 모아 돌려줍니다.",
  "summary": "서로 독립적인 작업에서 일부가 실패해도 성공한 항목과 다시 처리할 항목을 구분할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "js-promise"
    },
    {
      "id": "js-promise-all",
      "type": "compare"
    },
    {
      "id": "js-destructuring",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Promise.allSettled",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
      "checked": "2026-12-12",
      "scope": "입력 순서별 결과 객체와 status에 따른 value 및 reason"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "첫 프로미스는 결과값 0으로 이행했고 둘째는 거부됐습니다. value가 참으로 평가되는지만 검사해도 성공 건수를 셀 수 있을까요?",
    "answer": "0도 성공 값이므로 그 검사는 성공을 놓칩니다. status가 \"fulfilled\"인 항목을 세어 한 건으로 집계합니다."
  },
  "comparisonTable": {
    "caption": "결과 객체 읽기",
    "columns": [
      "status",
      "읽을 속성",
      "담긴 내용"
    ],
    "rows": [
      [
        "fulfilled",
        "value",
        "작업 결과"
      ],
      [
        "rejected",
        "reason",
        "실패 이유"
      ]
    ]
  }
}
---

세 장의 사진에서 작은 미리보기를 만듭니다. 첫째와 셋째는 정상이고 둘째 파일만 읽을 수 없습니다. 세 작업의 프로미스를 사진 순으로 전달하고 Promise.allSettled의 결과를 기다립니다.

배열에는 세 개의 결과 객체가 있습니다. status가 "fulfilled"인 첫째와 셋째에서 value를 꺼내 표시합니다. 두 번째는 "rejected"이므로 reason을 읽고 해당 사진 자리에 실패 표시를 붙입니다.

묶음을 기다리는 데 성공했다는 사실은 사진 세 장이 모두 정상이라는 뜻과 다릅니다. 각 status를 확인해야 합니다. 또 한 작업이 계속 대기하면 나머지가 끝나도 최종 배열은 아직 나오지 않습니다.
