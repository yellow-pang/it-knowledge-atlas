---
{
  "id": "js-string-normalize",
  "name": "문자열의 유니코드 정규화",
  "aliases": [
    "String.prototype.normalize",
    "NFC와 NFD"
  ],
  "tags": [
    "JavaScript",
    "유니코드"
  ],
  "domains": [
    "programming"
  ],
  "definition": "유니코드 정규화는 같은 문자를 표현하는 여러 코드 포인트 배열을 일정한 규칙에 따라 통일하는 과정입니다.",
  "summary": "모양이 같은 단어가 검색에서 빠진다면 두 문자열의 구성부터 비교해 볼 수 있습니다.",
  "relations": [
    {
      "id": "js-string-length",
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
      "title": "MDN JavaScript · String.normalize",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize",
      "checked": "2026-12-12",
      "scope": "정준적으로 동등한 표현을 NFC 또는 NFD로 통일하기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "NFC로 바꾼 제목을 저장한 뒤 검색어만 NFD로 바꾸었습니다. 같은 é가 있는 두 문자열의 일치가 보장될까요?",
    "answer": "이 경우에는 다른 구성으로 남습니다. 비교할 양쪽에 같은 정규화 형식을 적용해야 합니다."
  }
}
---

도서 제목에 쓰인 é가 어떤 자료에서는 미리 합쳐진 U+00E9로, 다른 자료에서는 e와 결합 악센트 U+0301의 조합으로 들어옵니다. 자바스크립트에서 두 표현을 그대로 ===로 비교하면 서로 다릅니다.

양쪽에 normalize("NFC")를 적용하면 이 예에서는 한 코드 포인트로 합쳐져 일치합니다. 두 쪽 모두 normalize("NFD")를 적용하면 e와 결합 악센트로 분해된 같은 결과를 얻습니다. 두 규칙은 만들어 내는 길이가 다릅니다.

정규화는 악센트를 없애는 연산이 아닙니다. é와 e를 같은 것으로 찾고 싶은지까지 결정하려면 검색이 구별해야 할 단어의 범위를 따로 정해야 합니다.
