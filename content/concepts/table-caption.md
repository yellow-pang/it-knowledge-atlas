---
{
  "id": "table-caption",
  "name": "표 제목과 요약",
  "aliases": [
    "Caption"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "caption은 표에 직접 연결해 그 표가 어떤 자료를 나타내는지 알려 주는 제목입니다.",
  "summary": "같은 열 이름을 가진 표가 여러 개라면 제목에 대상과 기간을 담는 것이 유용합니다. 읽기 순서가 복잡할 때에는 구조를 따로 설명할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-heading"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Caption & Summary | Web Accessibility Initiative (WAI) | W3C",
      "url": "https://www.w3.org/WAI/tutorials/tables/caption-summary/",
      "checked": "2026-12-12",
      "scope": "표 식별과 구조 설명"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "한 학급의 중간고사와 기말고사 점수표가 있습니다. 둘 다 ‘점수’라고만 제목을 달면 무엇이 빠지나요?",
    "answer": "어느 시험인지 구분할 수 없습니다. 학급과 시험을 포함한 서로 다른 caption을 각 표에 연결합니다."
  }
}
---

보고서 위아래에 월요일부터 금요일까지의 대출 건수를 정리한 표가 있습니다. 위쪽은 본관, 아래쪽은 분관 자료입니다. 두 표에서 첫 열과 마지막 열의 이름은 같습니다.

표 밖에 ‘본관’이라는 글을 놓으면 시각적으로는 가까워도 보조 기술이 표로 바로 이동했을 때 그 글을 지나칠 수 있습니다. table의 첫 부분에 caption을 두고 ‘3월 첫째 주 본관 대출 건수’라고 적습니다.

분관 표에도 구별되는 제목을 붙입니다. 표의 제목만 추려 읽었을 때 지점과 기간을 고를 수 있는지 확인합니다. 개별 숫자가 무엇을 뜻하는지는 행과 열 머리글로 설명합니다.
