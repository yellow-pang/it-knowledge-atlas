---
{
  "id": "js-promise",
  "name": "프로미스의 대기와 결과 확정",
  "aliases": [
    "JavaScript Promise",
    "프라미스 상태"
  ],
  "tags": [
    "JavaScript",
    "비동기 처리"
  ],
  "domains": [
    "programming"
  ],
  "definition": "프로미스는 비동기 작업이 향후 내놓을 값이나 실패 이유를 다룰 수 있게 해 주는 자바스크립트 객체입니다.",
  "summary": "작업을 요청한 시점과 결과를 이용할 수 있는 시점을 분리해 생각할 수 있습니다.",
  "relations": [
    {
      "id": "function-parameters-return",
      "type": "prerequisite"
    },
    {
      "id": "conditional-branch",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Global Objects.Promise",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
      "checked": "2026-12-12",
      "scope": "pending과 fulfilled 및 rejected의 의미와 처리 함수의 연결"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "작업이 값 0으로 이행했습니다. 0을 거짓으로 평가하는 언어 규칙 때문에 실패 처리 함수가 실행될까요?",
    "answer": "이행 상태이므로 성공 처리 함수가 0을 받습니다. 값의 참과 거짓으로 상태를 정하지 않습니다."
  }
}
---

녹음 파일의 길이를 계산하는 함수가 프로미스를 반환합니다. 아직 파일을 읽는 중이면 프로미스는 대기 상태입니다. 이 객체를 곧바로 60으로 나눈다고 해서 녹음 시간이 분으로 바뀌지는 않습니다.

계산이 성공하면 초 단위 값 125와 함께 이행 상태가 됩니다. 파일을 해석하지 못하면 실패 이유를 담은 거부 상태가 될 수 있습니다. 이행과 거부를 합쳐 결과가 확정됐다고 합니다.

한번 이행한 프로미스가 시간이 지나서 거부로 바뀌지는 않습니다. 같은 프로미스에 여러 처리 함수를 연결해도 작업을 처음부터 반복할 필요 없이 같은 결과를 이용할 수 있습니다. 새 파일을 분석하려면 새 작업을 요청합니다.
