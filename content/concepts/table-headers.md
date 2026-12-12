---
{
  "id": "table-headers",
  "name": "표의 행 머리글과 열 머리글",
  "aliases": [
    "scope"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "표의 머리글은 데이터 셀이 가리키는 대상을 나타내며 scope로 같은 행 또는 열에 적용되는 범위를 밝힐 수 있습니다.",
  "summary": "‘12’라는 숫자만 들어서는 언제 어디에서 셌는지 모릅니다. 표에서 가로로 만나는 이름과 세로로 만나는 이름을 모두 찾아봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "table-caption"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Tables with Two Headers | Web Accessibility Initiative (WAI) | W3C",
      "url": "https://www.w3.org/WAI/tutorials/tables/two-headers/",
      "checked": "2026-12-12",
      "scope": "행과 열의 머리글 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "세로로 제품명, 가로로 분기를 나열했습니다. 제품명과 분기 이름에 각각 어떤 scope를 지정할까요?",
    "answer": "각 행의 제품명에는 row, 각 열 위의 분기 이름에는 col을 붙여 수치와 연결합니다."
  }
}
---

도서관 좌석표에서 열은 오전과 오후, 행은 1층과 2층입니다. 2층 행의 오후 열에 12가 적혀 있습니다. 이 칸의 뜻은 ‘2층 오후 빈 좌석 12개’입니다.

열 위쪽 오전과 오후는 th 요소에 scope="col"을 줍니다. 왼쪽의 층 이름은 th에 scope="row"를 줍니다. 숫자 셀에는 td를 씁니다.

첫 줄을 굵게 꾸미기만 해서는 어떤 숫자에 어떤 이름이 붙는지 구조가 생기지 않습니다. 표 안의 임의의 칸으로 건너갔을 때 행과 열 이름을 함께 읽을 수 있는지 확인합니다.
