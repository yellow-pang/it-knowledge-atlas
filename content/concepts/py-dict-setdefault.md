---
{
  "id": "py-dict-setdefault",
  "name": "사전의 첫 값 등록",
  "aliases": [
    "dict.setdefault",
    "키 초기화"
  ],
  "tags": [
    "Python",
    "그룹별 목록"
  ],
  "domains": [
    "programming"
  ],
  "definition": "setdefault는 키가 없을 때만 기본값을 사전에 넣고 그 키에 연결된 값을 돌려줍니다.",
  "summary": "여러 기록을 같은 분류로 모을 때 처음 나타난 분류의 빈 목록을 만들고 그 뒤에는 기존 목록에 계속 추가할 수 있습니다.",
  "relations": [
    {
      "id": "py-dict-get",
      "type": "prerequisite"
    },
    {
      "id": "py-list-growth",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Types",
      "url": "https://docs.python.org/3/library/stdtypes.html",
      "checked": "2026-12-12",
      "scope": "setdefault의 삽입 조건과 실제로 저장된 값의 반환"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "d = {\"봄\": 0}입니다. d.setdefault(\"봄\", 3)과 d.setdefault(\"여름\", 4)의 반환값과 최종 사전은 어떻게 되나요?",
    "answer": "첫 호출은 이미 있는 0을 돌려주고 두 번째는 새로 넣은 4를 돌려줍니다. 최종 사전은 {\"봄\": 0, \"여름\": 4}입니다."
  }
}
---

수강 신청이 ("목공", "진"), ("요리", "윤"), ("목공", "민") 순서로 들어옵니다. 강좌명이 키이고 신청자 목록이 값인 빈 사전 groups에서 시작합니다.

각 신청에 groups.setdefault(course, []).append(name)을 적용합니다. 첫 목공 신청에서는 빈 리스트를 등록한 뒤 진을 넣습니다. 두 번째 목공 신청에서는 이미 존재하는 리스트를 받아 민을 덧붙입니다.

모든 신청을 처리하면 목공에 두 명, 요리에 한 명이 남습니다. 매번 groups[course] = []를 먼저 실행했다면 앞선 신청자가 사라집니다. 반대로 get(course, [])만으로 받은 임시 목록은 없는 키에 저장되지 않아 추가 결과가 남지 않습니다.
