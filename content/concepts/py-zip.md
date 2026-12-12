---
{
  "id": "py-zip",
  "name": "여러 목록의 같은 차례 묶기",
  "aliases": [
    "Python zip",
    "병렬 순회"
  ],
  "tags": [
    "Python",
    "리스트 짝짓기"
  ],
  "domains": [
    "programming"
  ],
  "definition": "zip은 여러 자료에서 하나씩 차례로 값을 꺼내 같은 차례의 값들을 튜플로 묶어 주는 함수입니다.",
  "summary": "기본 설정에서는 어느 한 자료가 끝나면 다음 묶음을 만들지 않습니다. 두 명단의 길이가 다를 수 있다면 짝을 만들기 전에 남는 항목을 어떻게 처리할지 정합니다.",
  "relations": [
    {
      "id": "py-unpack",
      "type": "prerequisite"
    },
    {
      "id": "py-enumerate",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Functions",
      "url": "https://docs.python.org/3/library/functions.html",
      "checked": "2026-12-12",
      "scope": "zip의 순회 순서와 기본 종료 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "과목 세 개와 점수 두 개를 zip에 넣어 순회했습니다. 기본 설정에서 몇 번 반복되며 결과만 보고 세 번째 과목의 점수가 0이라고 결론 내릴 수 있나요?",
    "answer": "두 번입니다. 세 번째 과목은 짝이 만들어지지 않았으므로 점수를 알 수 없습니다. 값 0이 들어 있는 경우라면 그 과목도 결과에 등장합니다."
  }
}
---

직원 이름은 ["민", "준", "솔"]이고 사물함 번호는 [12, 15]입니다. list(zip(names, lockers))를 실행하면 [("민", 12), ("준", 15)]가 됩니다.

세 번째 이름에 붙일 번호가 없어 솔은 결과에 보이지 않습니다. 기본 동작은 누락된 칸을 임의의 값으로 채워 주지 않습니다. 모두에게 하나씩 주기로 했다면 두 리스트의 길이를 먼저 비교하는 편이 안전합니다.

길이가 맞아도 확인할 일이 있습니다. 사물함 번호만 따로 정렬하면 각 이름과 나란히 놓인 값이 달라집니다. 배정 기록을 정렬해야 한다면 처음부터 짝을 만든 뒤 그 짝을 단위로 움직입니다.
