---
{
  "id": "js-promise-then",
  "name": "then의 반환값 연결",
  "aliases": [
    "Promise.prototype.then",
    "프로미스 체인"
  ],
  "tags": [
    "JavaScript",
    "비동기 처리"
  ],
  "domains": [
    "programming"
  ],
  "definition": "then은 프로미스에 결과 처리 함수를 등록하고 그 처리의 결과를 나타내는 새 프로미스를 즉시 반환합니다.",
  "summary": "앞 단계에서 내준 값이 다음 단계의 입력이 되므로 return이 빠지면 연결할 값이 달라집니다.",
  "relations": [
    {
      "id": "js-promise",
      "type": "prerequisite"
    },
    {
      "id": "function-parameters-return",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Promise.then",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
      "checked": "2026-12-12",
      "scope": "처리 함수가 반환한 값과 프로미스에 따라 새 프로미스가 확정되는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "p가 3으로 이행하고 p.then(n => n + 1)과 p.then(n => n * 2)를 따로 등록했습니다. 둘째 함수가 받는 값은 무엇인가요?",
    "answer": "둘 다 원래 p에 연결했으므로 둘째 함수도 3을 받습니다. 첫 함수에서 만든 4를 받으려면 그 함수가 연결된 새 프로미스에 이어 붙입니다."
  }
}
---

강의 재생 시간을 초로 받아 두 배속으로 보는 데 걸리는 분을 구합니다. Promise.resolve(240).then(s => s / 2).then(t => t / 60)에서는 첫 함수가 120을 내주고 다음 함수가 2를 내줍니다.

처음 호출한 줄에서 바로 숫자 2가 반환되지는 않습니다. 줄 전체의 값은 프로미스입니다. 첫 함수에서 다른 프로미스를 반환한다면 그 결과가 정해진 뒤에야 다음 처리를 이어 갈 수 있습니다.

첫 함수를 s => { s / 2 }로 바꾸면 명시적으로 돌려준 값이 없어 다음 함수에 undefined가 전달됩니다. 60으로 나눈 결과가 NaN이 되므로 단계를 연결할 때 각 함수가 실제로 내보내는 값을 확인합니다.
