---
{
  "id": "dom-dataset",
  "name": "HTML 사용자 정의 데이터",
  "aliases": [
    "dataset"
  ],
  "tags": [
    "DOM"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "dataset은 HTML 요소의 data-* 속성을 자바스크립트에서 문자열 값으로 다루는 인터페이스입니다.",
  "summary": "data-book-id는 dataset.bookId로 읽습니다. 숫자와 참거짓을 저장해도 다시 읽을 때는 어떤 값인지 해석해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-button"
    },
    {
      "type": "related",
      "id": "dom-class-list"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "HTMLElement: dataset property - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset",
      "checked": "2026-12-12",
      "scope": "속성 이름 변환과 문자열 저장"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "data-item-count에 2를 기록하고 dataset.itemCount + 1을 계산했습니다. 결과와 이유를 설명해 보세요.",
    "answer": "문자열 '2'와 1이 이어져 '21'이 됩니다. 수량이 맞는지 검증하고 숫자로 변환한 뒤 더해야 3이 됩니다."
  }
}
---

책 대여 버튼에 data-book-id="007"과 data-ready="false"를 적었습니다. 화면에 ‘신청’만 보이더라도 어느 책을 가리키는지 버튼에서 바로 찾을 수 있습니다.

dataset.bookId를 숫자로 바꾸면 앞의 0 두 개가 사라집니다. 도서 번호가 식별용이라면 문자 그대로 둡니다. 반대로 남은 권수를 더할 때는 숫자로 바꿔야 합니다.

dataset.ready를 조건문에 바로 넣으면 글자가 있는 문자열이라 참으로 처리됩니다. 'true'와 같은지 비교합니다. 값이 없는 상태를 나타내려면 null 대입이 'null'이라는 글자를 남긴다는 점에 주의해 속성을 삭제합니다.
