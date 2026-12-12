---
{
  "id": "js-promise-all",
  "name": "Promise.all과 전체 성공 조건",
  "aliases": [
    "Promise.all",
    "프로미스 일괄 대기"
  ],
  "tags": [
    "JavaScript",
    "비동기 조합"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Promise.all은 입력 프로미스가 모두 이행되면 값들을 배열로 전달하고 하나라도 거부되면 실패를 전하는 프로미스를 만듭니다.",
  "summary": "끝나는 시각이 제각각이어도 결과를 처음 넣은 순서대로 꺼내 쓸 수 있습니다.",
  "relations": [
    {
      "id": "js-await",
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
      "title": "MDN JavaScript · Promise.all",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
      "checked": "2026-12-12",
      "scope": "모든 입력이 이행될 때의 결과 순서와 첫 거부의 전달"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 작업 중 마지막에 넣은 작업이 가장 먼저 실패했습니다. 앞의 두 작업이 끝나야만 묶음의 거부를 확인할 수 있나요?",
    "answer": "앞의 작업이 모두 끝날 필요는 없습니다. 묶음의 거부만으로 각 작업의 최종 결과까지 알 수는 없습니다."
  }
}
---

사진과 설명을 한 카드에 함께 인쇄합니다. readPhoto()와 readCaption()을 호출해 얻은 프로미스 두 개를 이 순서로 배열에 넣고 Promise.all에 건넵니다.

설명이 먼저 준비돼도 기다린 결과의 첫 번째 자리는 사진이고 두 번째가 설명입니다. 둘 중 하나가 거부되면 완성된 카드로 간주하지 않고 실패를 다룰 수 있습니다. 먼저 관찰한 거부 이유가 묶음의 실패 이유가 됩니다.

함수 두 개를 호출하지 않고 [readPhoto, readCaption]처럼 함수 자체를 넘기면 두 함수가 자동으로 실행되지 않습니다. 이 경우에는 함수가 그대로 결과 배열에 들어가므로 작업을 시작하는 호출과 결과를 기다리는 단계를 구별합니다.
