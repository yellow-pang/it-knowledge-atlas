---
{
  "id": "alt-decorative",
  "name": "장식 이미지와 빈 대체 텍스트",
  "aliases": [
    "Decorative Images"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "장식 이미지는 문맥에 새 정보를 더하지 않아 대체 텍스트를 비워도 내용이 온전히 전달되는 그림입니다.",
  "summary": "img에 alt=\"\"를 넣으면 읽을 별도 설명이 없음을 나타냅니다. 속성 자체를 생략하면 파일명이 읽히는 경우가 있습니다.",
  "relations": [
    {
      "type": "compare",
      "id": "alt-informative"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Decorative Images | Web Accessibility Initiative (WAI) | W3C",
      "url": "https://www.w3.org/WAI/tutorials/images/decorative/",
      "checked": "2026-12-12",
      "scope": "빈 alt와 중복 정보"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "상품명 옆 별이 인기 상품을 표시합니다. 언제 별 그림의 대체 텍스트를 비울 수 있나요?",
    "answer": "같은 위치에서 ‘인기 상품’이라는 뜻이 이미 글로 전달될 때입니다. 별만으로 구분한다면 그 정보를 남겨야 합니다."
  }
}
---

강좌 제목 양옆에 작은 잎사귀 그림이 있습니다. 화면에서는 계절감을 주지만 강좌명과 일정은 이미 글로 적혀 있습니다. 목록이 스무 줄이라면 ‘나뭇잎’이라는 설명이 마흔 번 끼어들 수 있습니다.

이미지를 지워도 어떤 강좌를 고를지 달라지지 않는다면 빈 alt를 둡니다. 이렇게 하면 장식 때문에 강좌 제목을 듣는 흐름이 끊기는 일을 줄입니다.

만약 잎사귀가 붙은 강좌만 야외 수업이라면 의미가 바뀝니다. 야외 수업이라는 글을 별도로 붙이거나 그림에 그 뜻을 줘야 합니다.
