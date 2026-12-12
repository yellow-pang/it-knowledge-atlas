---
{
  "id": "binary-exponentiation",
  "name": "이진 거듭제곱",
  "aliases": [
    "Binary exponentiation",
    "반복 제곱법"
  ],
  "tags": [
    "알고리즘",
    "정수 알고리즘"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "이진 거듭제곱은 음이 아닌 정수 지수를 2의 거듭제곱들의 합으로 나누어 필요한 곱셈 수를 줄이는 방법입니다.",
  "summary": "밑을 한 번씩 더 곱하는 대신 직전에 구한 값을 제곱해 지수를 두 배씩 키웁니다.",
  "relations": [
    {
      "id": "binary-number",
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
      "title": "Binary Exponentiation - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/algebra/binary-exp.html",
      "checked": "2026-12-12",
      "scope": "이진 지수의 각 비트를 따라 제곱 결과를 재사용하는 계산과 모듈러 연산"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "3의 6제곱을 5로 나눈 나머지는 얼마인가요?",
    "answer": "3의 제곱은 나머지 4이고 네제곱은 4를 제곱해 나머지 1입니다. 두 나머지를 곱하면 최종 나머지 4를 얻습니다."
  }
}
---

2의 13제곱을 계산합니다. 13은 이진수 1101로 8과 4와 1의 합입니다. 2에서 출발해 제곱하면 4, 다시 제곱하면 16, 한 번 더 제곱하면 256을 얻습니다. 각각 지수가 2, 4, 8인 값입니다.

필요한 지수에 해당하는 256과 16과 2를 곱하면 8192입니다. 지수 2인 값 4는 다음 제곱을 만드는 데 썼지만 최종 곱에는 따로 넣지 않습니다. 지수의 각 비트만 확인하므로 곱셈 횟수는 지수 n에 대해 O(log n) 규모입니다.

결과 자체가 매우 커질 수 있어 한 번의 곱셈 비용까지 일정하다고 볼 수는 없습니다. 특정 수로 나눈 나머지만 필요하다면 곱하거나 제곱할 때마다 나머지를 남겨 다룰 숫자의 크기를 제한합니다.
