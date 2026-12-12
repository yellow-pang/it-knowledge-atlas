---
{
  "id": "py-enumerate",
  "name": "반복 항목에 번호 붙이기",
  "aliases": [
    "enumerate",
    "열거 함수"
  ],
  "tags": [
    "Python",
    "반복문"
  ],
  "domains": [
    "programming"
  ],
  "definition": "enumerate는 순회하면서 매번 현재 번호와 항목을 한 쌍으로 내놓는 파이썬 내장 함수입니다.",
  "summary": "항목을 읽을 때마다 수동으로 번호를 증가시키는 코드를 줄일 수 있습니다. 표시 번호를 몇 번부터 시작할지와 실제 리스트 위치가 어떻게 다른지 확인합니다.",
  "relations": [
    {
      "id": "py-unpack",
      "type": "prerequisite"
    },
    {
      "id": "for-loop-range",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Functions",
      "url": "https://docs.python.org/3/library/functions.html",
      "checked": "2026-12-12",
      "scope": "enumerate의 순회 값과 start로 지정한 첫 번호"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 줄짜리 파일에서 첫 줄을 이미 읽고 남은 두 줄에 enumerate(..., start=2)를 사용했습니다. 어떤 번호가 나오며 몇 줄을 더 건너뛰나요?",
    "answer": "2와 3이 나옵니다. 더 건너뛰는 줄은 없습니다. start는 지금 읽을 첫 항목에 붙일 번호를 정합니다."
  }
}
---

문제 목록이 ["SQL", "정렬", "SQL"]입니다. 화면에는 1번부터 번호를 붙이며 같은 제목이 다시 나와도 독립된 문제로 표시하려고 합니다.

for no, title in enumerate(titles, start=1)을 반복문의 머리에 쓰면 no와 title에는 차례로 (1, "SQL"), (2, "정렬"), (3, "SQL")이 들어갑니다. 제목으로 첫 위치를 찾았다면 마지막 SQL도 1번으로 표시될 수 있습니다.

start는 순회를 어디서 시작할지 정하는 값이 아닙니다. 5를 주면 맨 앞 SQL부터 5번을 받습니다. 그 번호로 titles[5]를 조회하면 항목이 세 개뿐이어서 IndexError가 납니다.
