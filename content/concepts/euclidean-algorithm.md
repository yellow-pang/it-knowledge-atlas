---
{
  "id": "euclidean-algorithm",
  "name": "유클리드 호제법",
  "aliases": [
    "Euclidean algorithm",
    "최대공약수"
  ],
  "tags": [
    "알고리즘",
    "정수 알고리즘"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "유클리드 호제법은 큰 수를 작은 수로 나눈 나머지를 이용해 두 정수의 최대공약수를 구하는 알고리즘입니다.",
  "summary": "나누는 수와 나머지의 공약수가 처음 두 수의 공약수와 같다는 성질을 이용합니다.",
  "relations": [
    {
      "id": "floor-division-modulo",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Euclidean algorithm for computing the greatest common divisor - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/algebra/euclid-algorithm.html",
      "checked": "2026-12-12",
      "scope": "나눗셈의 나머지를 사용해 최대공약수를 보존하는 반복과 종료 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 일정이 48일과 18일 간격으로 반복됩니다. 두 간격을 모두 정수 배로 표현할 수 있는 가장 긴 공통 단위는 며칠인가요?",
    "answer": "48을 18로 나누면 12, 18을 12로 나누면 6이 남고 12는 6의 배수입니다. 가장 긴 단위는 6일입니다."
  }
}
---

길이가 각각 84cm와 30cm인 두 끈을 남김없이 같은 길이의 조각으로 자릅니다. 가능한 길이 중 가장 긴 것을 찾기 위해 84에서 30을 두 번 빼면 24가 남습니다.

84와 30을 모두 나누어떨어지게 하는 길이는 두 수의 차인 84-2×30, 곧 24도 나눕니다. 반대로 30과 24를 나누는 길이는 30을 두 번 더하고 24를 더한 84도 나눕니다. 따라서 (84, 30)을 (30, 24)로 바꿔도 됩니다.

30을 24로 나누면 6이 남고 24를 6으로 나누면 나머지가 0입니다. 마지막으로 나눈 수 6이 최대공약수입니다. 나머지가 0이 된 뒤에 또 나누려 하면 0으로 나누는 문제가 생기므로 여기서 멈춥니다.
