---
{
  "id": "jest-asynchronous",
  "name": "비동기 완료 검증",
  "aliases": [
    "rejects",
    "resolves"
  ],
  "tags": [
    "Jest"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "비동기 테스트는 검사 대상 작업이 끝날 때까지 테스트 실행기가 기다리도록 완료 신호를 전달해야 합니다.",
  "summary": "프로미스를 반환하거나 await로 기다립니다. 거절 자체가 기대 결과라면 rejects를 이용해 성공으로 끝나는 잘못된 경로도 잡습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "jest-exceptions"
    },
    {
      "type": "related",
      "id": "fetch-status"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Testing Asynchronous Code · Jest",
      "url": "https://jestjs.io/docs/asynchronous",
      "checked": "2026-12-12",
      "scope": "프로미스 반환과 대기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "결과 비교가 담긴 then을 호출만 하고 반환하지 않았습니다. 테스트가 너무 빨리 끝난다면 어떻게 바꿀까요?",
    "answer": "then이 반환한 프로미스를 테스트에서 반환하거나 그 작업을 await로 기다립니다. 비교가 끝날 때까지 실행기가 기다려야 합니다."
  }
}
---

저장 함수가 연결 실패 시 프로미스를 거절해야 합니다. 테스트에서 함수를 호출한 뒤 catch 안에만 오류 검사를 넣고 기다리지 않으면 검사 전에 테스트가 종료될 수 있습니다.

비동기 테스트에서 await expect(save()).rejects.toThrow('연결')로 결과를 기다립니다. 연결 오류가 예상대로 나타나면 통과하고 저장이 뜻밖에 성공하면 실패합니다.

직접 try와 catch로 검사할 때도 성공 경로에서 검사가 건너뛰어질 수 있습니다. 예상한 검사 호출 횟수를 지정하거나 잘못된 성공 경로를 명시적으로 실패시킵니다. 실패 상황을 실제로 만들었는지도 살펴봅니다.
