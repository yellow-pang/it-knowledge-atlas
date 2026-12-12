---
{
  "id": "js-await",
  "name": "await와 함수의 실행 재개",
  "aliases": [
    "JavaScript await",
    "비동기 함수의 대기"
  ],
  "tags": [
    "JavaScript",
    "비동기 처리"
  ],
  "domains": [
    "programming"
  ],
  "definition": "await는 자바스크립트에서 값을 기다리는 동안 해당 비동기 함수의 이어질 실행을 잠시 멈추는 연산자입니다.",
  "summary": "이미 결과가 있는 프로미스를 기다려도 바로 다음 문장보다 호출한 쪽의 동기 코드가 먼저 실행될 수 있습니다.",
  "relations": [
    {
      "id": "js-promise-then",
      "type": "prerequisite"
    },
    {
      "id": "js-promise-catch",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Operators.await",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await",
      "checked": "2026-12-12",
      "scope": "비동기 함수의 중단과 재개 순서 및 거부 시 예외 전달"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "async 함수에서 await 5 바로 뒤에 \"끝\"을 기록합니다. 호출 직후 바깥에서 \"다음\"을 기록하면 무엇이 먼저인가요?",
    "answer": "일반 숫자를 기다리는 경우에도 실행을 잠시 양보합니다. \"다음\" 이후 \"끝\"이 기록됩니다."
  }
}
---

학습 자료를 표시하는 async 함수가 먼저 "시작"을 기록합니다. 이어 await Promise.resolve("자료")로 받은 문자열을 기록합니다. 바깥에서는 이 함수를 호출하고 반환된 프로미스를 기다리지 않은 채 곧바로 "메뉴"를 기록합니다.

첫 번째 기록은 "시작"입니다. await에서 호출한 쪽으로 제어가 돌아가 "메뉴"가 남습니다. 이후 멈춘 함수가 재개되면서 "자료"가 마지막에 기록됩니다. 기다리는 함수 밖의 흐름도 함께 멈춘다고 생각하면 예상 순서가 달라집니다.

프로미스가 거부되면 await를 쓴 지점에서 실패 이유가 예외로 전달됩니다. 함수 안에서 처리하려면 기다리는 문장을 try 안에 두고 catch에서 복구할 수 있습니다.
