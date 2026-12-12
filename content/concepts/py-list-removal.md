---
{
  "id": "py-list-removal",
  "name": "리스트의 값 삭제와 위치 삭제",
  "aliases": [
    "list.remove",
    "list.pop"
  ],
  "tags": [
    "Python",
    "리스트 삭제"
  ],
  "domains": [
    "programming"
  ],
  "definition": "remove는 지정한 값과 같은 첫 항목을 지우고 pop은 지정한 위치의 항목을 꺼내면서 목록에서 없앱니다.",
  "summary": "같은 값이 여러 번 있을 때는 지워야 할 대상이 값으로 정해졌는지 위치로 정해졌는지부터 확인합니다. 삭제한 값을 다시 쓸지도 고려합니다.",
  "relations": [
    {
      "id": "py-list-growth",
      "type": "prerequisite"
    },
    {
      "id": "stack",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Data Structures",
      "url": "https://docs.python.org/3/tutorial/datastructures.html",
      "checked": "2026-12-12",
      "scope": "remove의 첫 일치 삭제와 pop의 위치별 반환, 예외 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[4, 7, 4]에서 remove(4)와 pop(0)을 각각 처음 목록에 호출합니다. 남은 값과 반환값을 비교하세요.",
    "answer": "두 경우 모두 [7, 4]가 남습니다. remove는 None을 돌려주고 pop은 꺼낸 4를 돌려줍니다. 삭제한 숫자를 합계에서 빼려면 반환값의 차이가 중요합니다."
  }
}
---

대기 순서가 ["빨강", "파랑", "빨강"]인 작업 목록을 받았습니다. 첫 번째 빨강은 예정대로 진행하고 마지막 빨강만 취소하려고 합니다.

이때 remove("빨강")을 호출하면 앞에서 찾은 빨강을 지워 ["파랑", "빨강"]이 남습니다. 처음 목록에 pop(2)를 적용하면 위치 2의 빨강을 돌려주고 ["빨강", "파랑"]을 남깁니다. 맨 끝을 꺼낼 때는 위치를 생략할 수 있습니다.

이미 지운 항목을 다시 지우면 어떻게 될까요? 없는 값을 remove로 찾으면 ValueError가 납니다. 존재하지 않는 위치를 pop으로 지정하면 IndexError가 납니다. 값과 위치 중 무엇이 잘못됐는지 구분할 수 있습니다.
