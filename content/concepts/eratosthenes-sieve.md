---
{
  "id": "eratosthenes-sieve",
  "name": "에라토스테네스의 체",
  "aliases": [
    "Sieve of Eratosthenes",
    "소수 체"
  ],
  "tags": [
    "알고리즘",
    "정수 알고리즘"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "에라토스테네스의 체는 일정 범위의 정수에서 작은 소수의 배수를 차례로 제외해 소수를 한꺼번에 찾는 방법입니다.",
  "summary": "합성수에는 그 수의 제곱근 이하인 소인수가 적어도 하나 있습니다. 따라서 상한의 제곱근 이하인 소수의 배수만 지워도 범위 안의 합성수를 모두 걸러낼 수 있습니다.",
  "relations": [
    {
      "id": "array",
      "type": "prerequisite"
    },
    {
      "id": "time-complexity",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Sieve of Eratosthenes - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html",
      "checked": "2026-12-12",
      "scope": "소수의 제곱부터 배수를 지우는 이유와 제곱근까지의 검사 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "49 이하의 소수를 구할 때 제곱이 49보다 작은 소수들만 사용하면 어떤 수를 잘못 남길까요?",
    "answer": "7의 제곱 49를 놓칩니다. 제곱이 상한과 같은 소수 7까지 처리해야 합니다."
  }
}
---

1부터 30까지의 소수를 찾습니다. 1은 소수가 아니므로 처음부터 제외합니다. 2는 남겨 두고 4부터 2씩 건너뛰며 표시합니다. 다음 소수 3에서는 6이 이미 표시돼 있으므로 9부터 3씩 건너뜁니다.

4는 앞에서 빠졌습니다. 5의 배수 중 10, 15, 20은 더 작은 소수의 배수라 남아 있지 않습니다. 따라서 5의 제곱인 25부터 표시하면 됩니다. 다음 소수 7의 제곱은 30보다 큽니다.

제곱근보다 큰 두 수만 곱해서는 30 이하의 합성수를 만들 수 없습니다. 남은 수가 소수입니다. 범위 전체를 표시하는 배열은 메모리를 차지하므로 큰 수 하나만 검사할 때도 항상 전체 표를 만드는 것이 알맞은지 생각합니다.
