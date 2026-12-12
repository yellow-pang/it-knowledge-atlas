---
{
  "id": "js-promise-catch",
  "name": "catch 이후의 복구와 전파",
  "aliases": [
    "Promise.prototype.catch",
    "프로미스 거부 처리"
  ],
  "tags": [
    "JavaScript",
    "오류 처리"
  ],
  "domains": [
    "programming"
  ],
  "definition": "프로미스의 catch는 거부 이유를 처리할 함수를 등록하고 그 처리가 끝난 뒤의 결과를 새 프로미스로 반환합니다.",
  "summary": "실패를 기록한 다음 정상 결과로 회복할지, 바깥에서도 실패를 알게 할지 결정해야 합니다.",
  "relations": [
    {
      "id": "js-promise-then",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Promise.catch",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch",
      "checked": "2026-12-12",
      "scope": "거부 처리 함수의 정상 반환과 예외 발생에 따른 새 프라미스 상태"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "오류를 출력만 하고 아무 값도 반환하지 않은 catch 뒤에 성공 처리 함수를 붙였습니다. 출력 자체가 성공했다면 어떤 값을 받을까요?",
    "answer": "함수가 정상 종료하며 undefined를 반환했으므로 성공 처리 함수도 undefined를 받습니다."
  }
}
---

독서 기록을 불러와 권수를 표시합니다. 읽기에 실패했을 때 목록 대신 빈 배열을 사용해도 되는 화면이라면 load().catch(() => []).then(rows => rows.length)로 0을 표시할 수 있습니다.

실패한 경우 catch의 함수가 빈 배열을 반환하므로 다음 성공 처리로 넘어갑니다. 원래 읽기가 성공했다면 catch의 함수는 건너뛰고 읽어 온 목록이 그대로 전달됩니다.

장애와 실제 완독 수 0을 구별해야 하는 통계 화면에서는 빈 배열을 돌려주면 의미가 바뀝니다. 실패를 기록한 후 throw error로 다시 던지면 뒤의 성공 처리를 건너뛰고 이어진 거부 처리에서 원인을 다룰 수 있습니다.
