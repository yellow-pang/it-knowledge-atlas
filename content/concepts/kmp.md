---
{
  "id": "kmp",
  "name": "KMP 문자열 탐색",
  "aliases": [
    "Knuth Morris Pratt",
    "접두사 함수"
  ],
  "tags": [
    "알고리즘",
    "문자열 검색"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "KMP는 패턴의 앞부분과 뒷부분이 겹치는 길이를 미리 구해 불일치가 발생해도 본문을 뒤로 되돌리지 않는 문자열 탐색 알고리즘입니다.",
  "summary": "이미 일치한 구간의 끝에 새 후보의 앞부분이 얼마나 남는지를 이용합니다.",
  "relations": [
    {
      "id": "array",
      "type": "prerequisite"
    },
    {
      "id": "linear-search",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prefix function - Knuth-Morris-Pratt - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/string/prefix-function.html",
      "checked": "2026-12-12",
      "scope": "접두사 함수로 일치한 부분의 경계를 찾아 불일치 후 비교를 이어 가는 방법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "패턴을 읽는 중 \"AAAA\"까지 일치했습니다. 이 네 글자 전체를 제외하면 앞뒤에 공통으로 나타나는 가장 긴 부분은 무엇인가요?",
    "answer": "길이 3의 \"AAA\"입니다. 앞과 뒤가 겹치더라도 전체보다 짧으면 후보가 될 수 있습니다."
  }
}
---

기록 "ABABABC"에서 "ABABC"를 찾습니다. 처음 네 글자 ABAB는 맞지만 다음 본문 글자가 A라서 패턴의 C와 다릅니다. 여기서 지금까지 일치한 ABAB의 끝 두 글자는 패턴의 시작과 같은 AB입니다.

이 두 글자를 새 후보의 첫 두 글자로 인정할 수 있습니다. 따라서 방금 맞지 않았던 본문 A를 패턴의 세 번째 A와 비교합니다. 이어 B와 C까지 맞으면 0부터 세어 위치 2에서 시작한 패턴을 찾습니다.

일치했던 길이마다 자기 전체를 제외한 가장 긴 공통 접두사와 접미사의 길이를 표에 기록합니다. 패턴 길이가 m, 본문 길이가 n이면 표를 만드는 작업을 합쳐 O(n+m) 시간에 검색할 수 있습니다.
