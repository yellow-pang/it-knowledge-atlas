---
{
  "id": "js-numeric-sort",
  "name": "배열 정렬의 숫자 비교 함수",
  "aliases": [
    "Array.prototype.sort",
    "자바스크립트 비교 함수"
  ],
  "tags": [
    "JavaScript",
    "배열 정렬"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 배열의 sort에 넘기는 비교 함수는 두 값의 상대 순서를 반환값의 부호로 알려 줍니다.",
  "summary": "숫자 배열도 비교 규칙을 생략하면 숫자의 크기순과 다른 결과가 나올 수 있습니다.",
  "relations": [
    {
      "id": "sorting",
      "type": "prerequisite"
    },
    {
      "id": "js-const",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Array.sort",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
      "checked": "2026-12-12",
      "scope": "기본 문자열 정렬과 비교 함수 부호 및 원본 배열 변경"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[30, 4, 11]에 (a, b) => b - a를 비교 함수로 주면 어떤 순서일까요?",
    "answer": "[30, 11, 4]입니다. 앞의 값이 클수록 뺄셈 결과가 음수가 되므로 큰 값이 앞에 옵니다."
  }
}
---

버스가 도착하기까지 남은 분이 [9, 12, 3]입니다. times.sort()를 실행하면 [12, 3, 9]가 됩니다. 일반적인 숫자도 기본 비교에서는 문자열로 바뀌어 "12"의 첫 코드 단위 "1"이 "3"보다 앞서기 때문입니다.

유한한 숫자를 오름차순으로 정렬하려면 times.sort((a, b) => a - b)를 쓸 수 있습니다. 3과 12를 비교하면 음수가 나와 3이 앞에 놓입니다. 양수라면 뒤에 놓고 0이면 원래의 상대 순서를 유지합니다.

sort는 기존 배열 자체를 바꾸고 그 배열을 돌려줍니다. 반환값에 새 이름을 붙여 두어도 등록 순서는 이미 사라진 뒤입니다. 원래 순서가 필요하면 먼저 배열을 복사해 복사본을 정렬합니다.
