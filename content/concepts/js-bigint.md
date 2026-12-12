---
{
  "id": "js-bigint",
  "name": "큰 정수와 BigInt 산술",
  "aliases": [
    "JavaScript BigInt",
    "임의 정밀도 정수"
  ],
  "tags": [
    "JavaScript",
    "정수 계산"
  ],
  "domains": [
    "programming"
  ],
  "definition": "BigInt는 자바스크립트의 Number가 정수를 안전하게 구별하는 범위를 넘어서는 큰 정수도 다룰 수 있는 타입입니다.",
  "summary": "처음 읽을 때부터 정밀도를 지켜야 이후 계산에서 한 단위의 차이를 보존할 수 있습니다.",
  "relations": [
    {
      "id": "js-number-conversion",
      "type": "prerequisite"
    },
    {
      "id": "floor-division-modulo",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Global Objects.BigInt",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
      "checked": "2026-12-12",
      "scope": "정수 리터럴과 문자열 변환 및 혼합 산술 제한과 나눗셈"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "-7n / 2n을 계산하면 -4n과 -3n 중 무엇이 나올까요?",
    "answer": "소수 부분을 0 방향으로 잘라 -3n이 됩니다. 음의 무한대 쪽으로 내린 값과 다릅니다."
  }
}
---

연속으로 번호를 발급하는 프로그램에서 9007199254740992와 9007199254740993을 일반 숫자 리터럴로 쓰면 같은 값으로 비교됩니다. 두 번째 정수를 그 크기에서 정확하게 표현할 수 없기 때문입니다.

9007199254740992n에 1n을 더하면 원하는 다음 번호를 얻습니다. 원본이 문자열이라면 BigInt("9007199254740993")처럼 바로 변환합니다. 먼저 Number로 바꿔 잃은 자릿수는 나중에 BigInt로 바꿔도 돌아오지 않습니다.

더하는 쪽을 1로 쓰면 두 숫자 타입이 섞여 TypeError가 납니다. 나눗셈에도 정수 규칙이 적용되어 7n / 2n은 소수 부분을 버린 3n입니다.
