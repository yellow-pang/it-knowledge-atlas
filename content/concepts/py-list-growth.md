---
{
  "id": "py-list-growth",
  "name": "리스트 끝에 한 값과 여러 값 넣기",
  "aliases": [
    "list.append",
    "list.extend"
  ],
  "tags": [
    "Python",
    "중첩 리스트"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬 리스트의 append는 전달한 값을 한 항목으로 붙이고 extend는 전달한 자료를 순회하며 항목을 차례로 붙입니다.",
  "summary": "여러 값을 담은 리스트 자체를 한 묶음으로 보관할 수도 있고 안의 값만 꺼내 기존 목록에 합칠 수도 있습니다. 전체 길이와 마지막 항목을 함께 확인해 보세요.",
  "relations": [
    {
      "id": "list-aliasing-copy",
      "type": "prerequisite"
    },
    {
      "id": "ordered-list",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Data Structures",
      "url": "https://docs.python.org/3/tutorial/datastructures.html",
      "checked": "2026-12-12",
      "scope": "list.append와 list.extend의 입력 처리 및 제자리 수정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "빈 리스트에 append([1, 2])를 하고 이어서 extend([3, 4])를 했습니다. 목록의 길이, 첫 항목과 마지막 항목은 무엇인가요?",
    "answer": "길이는 3입니다. 첫 항목은 [1, 2] 전체이고 마지막 항목은 4입니다. 두 번째 호출은 3과 4를 각각 넣습니다."
  }
}
---

한 반의 출석부가 ["민서"]이고 새 학생 명단이 ["현우", "지수"]입니다. 세 학생 이름을 한 줄씩 인쇄하려고 합니다.

출석부에 append로 새 명단을 붙이면 길이는 2가 됩니다. 마지막 항목은 두 이름을 가진 리스트입니다. 반면 원래 출석부에 extend로 붙이면 길이가 3이고 마지막 항목은 문자열 "지수"입니다.

새 학생이 한 명이라서 extend("하린")을 쓰면 파이썬은 문자열도 순회할 수 있어 "하"와 "린"을 따로 넣습니다. 이름 하나를 보태려면 append("하린")을 씁니다. 두 메서드 모두 원래 리스트를 바꾸고 None을 돌려줍니다.
