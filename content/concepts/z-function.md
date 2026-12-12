---
{
  "id": "z-function",
  "name": "문자열 Z 함수",
  "aliases": [
    "Z algorithm",
    "Z 배열"
  ],
  "tags": [
    "알고리즘",
    "문자열 검색"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "문자열의 Z 함수는 각 위치에서 시작한 문자열이 전체 문자열의 맨 앞과 몇 글자나 연속해서 일치하는지 기록합니다.",
  "summary": "한 번 알아낸 긴 일치 구간 안에서는 앞서 구한 정보를 이용해 비교를 줄일 수 있습니다.",
  "relations": [
    {
      "id": "array",
      "type": "prerequisite"
    },
    {
      "id": "kmp",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Z-function - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/string/z-function.html",
      "checked": "2026-12-12",
      "scope": "각 위치에서 시작하는 부분과 전체 접두사의 최대 일치 길이 및 일치 구간 재사용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "\"AAAA\"에서 위치 1과 3의 Z 값은 각각 얼마인가요?",
    "answer": "위치 1부터는 세 글자가, 위치 3부터는 한 글자가 남습니다. 모두 접두사와 같아 각각 3과 1입니다."
  }
}
---

문자열 "ABABA"의 위치를 0부터 셉니다. 위치 1에서는 B와 맨 앞 A가 달라 일치 길이가 0입니다. 위치 2에서 시작한 ABA는 맨 앞 세 글자와 같고 거기서 문자열이 끝나므로 길이가 3입니다.

자기 자신과 비교하는 0번 값을 0으로 정한 관례에서는 결과가 [0, 0, 3, 0, 1]입니다. 일치 시작점마다 새로 비교하면 같은 글자를 여러 번 확인할 수 있어 이미 확인한 구간의 오른쪽 끝을 관리합니다.

패턴 뒤에 구분 기호와 검색할 본문을 붙이면 본문 쪽에서 일치 길이가 패턴 길이인 자리를 찾을 수 있습니다. 구분 기호가 입력에도 등장하면 일치가 그 경계를 넘어갈 수 있으므로 양쪽에 없는 값을 고릅니다.
