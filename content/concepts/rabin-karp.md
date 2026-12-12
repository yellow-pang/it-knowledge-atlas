---
{
  "id": "rabin-karp",
  "name": "라빈·카프 문자열 탐색",
  "aliases": [
    "Rabin Karp",
    "롤링 해시 문자열 검색"
  ],
  "tags": [
    "알고리즘",
    "문자열 검색"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "라빈·카프는 찾는 패턴과 같은 길이의 구간마다 해시값을 비교해 일치할 가능성이 있는 위치를 좁히는 탐색 방법입니다.",
  "summary": "한 글자씩 겹치는 구간에서 해시를 갱신하면 매번 그 구간의 모든 글자를 읽을 필요가 없습니다.",
  "relations": [
    {
      "id": "hash-collision",
      "type": "prerequisite"
    },
    {
      "id": "sliding-window",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Rabin-Karp for String Matching - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/string/rabin-karp.html",
      "checked": "2026-12-12",
      "scope": "문자열의 다항식 해시와 고정 길이 부분 문자열의 해시 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 규칙으로 \"141\"을 찾다가 \"148\"을 만났습니다. 두 구간을 동일한 문자열로 처리할 수 있을까요?",
    "answer": "두 정수의 차이가 7이므로 나머지는 같지만 마지막 글자가 다릅니다. 본문 대조에서 제외해야 합니다."
  }
}
---

숫자 문자열 "31415"에서 "141"을 찾습니다. 원리를 보기 위해 세 자리 수를 7로 나눈 나머지를 해시로 씁니다. 목표값 141의 나머지는 1이고 첫 구간 314의 나머지는 6이라서 첫 위치는 제외합니다.

한 칸 옮길 때 314에서 맨 앞 자리의 기여분 300을 빼고 남은 14에 10을 곱한 뒤 새 숫자 1을 더하면 141입니다. 긴 문자열에서도 이런 계산의 각 단계에 나머지를 적용해 해시를 갱신할 수 있습니다.

나머지가 1인 다른 세 자리 수도 있습니다. 정확한 검색이 필요하면 해시가 같은 후보에서 실제 문자열을 대조합니다. 충돌이 자주 일어나면 후보를 확인하는 비용이 늘어납니다.
