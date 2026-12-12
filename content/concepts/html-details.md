---
{
  "id": "html-details",
  "name": "접고 펼치는 부가 설명",
  "aliases": [
    "HTML details"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "details는 사용자가 요약을 선택해 안쪽 설명을 펼치거나 접을 수 있는 HTML 요소입니다.",
  "summary": "summary에 펼치기 전에도 뜻이 통하는 제목을 둡니다. open은 값의 철자보다 속성이 있는지로 열림 상태를 판단합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-heading"
    },
    {
      "type": "related",
      "id": "html-button"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<details> HTML details disclosure element - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details",
      "checked": "2026-12-12",
      "scope": "요약 제목과 열림 상태"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "세부 배송 조건이 처음부터 보입니다. HTML에 open=\"0\"이 있다면 왜 그럴까요?",
    "answer": "open이 존재하므로 펼친 상태입니다. 값으로 0을 쓰는 대신 속성 자체를 제거하면 기본적으로 접힙니다."
  }
}
---

수학 문제 아래에 풀이를 감춰 두고 직접 풀어 본 뒤 확인하게 하려 합니다. details의 첫 summary에는 ‘정답과 풀이 과정’을 쓰고 나머지 내용에는 계산 단계를 둡니다.

브라우저가 기본으로 제공하는 열기와 닫기를 사용할 수 있습니다. 요약이 모두 ‘더 보기’라면 무엇이 나올지 알기 어렵습니다. 힌트와 정답을 따로 두었다면 제목에서 구분해 줍니다.

처음에 닫아 두려고 open="false"를 넣으면 오히려 펼쳐집니다. 불리언 속성은 존재 자체가 참이므로 처음부터 닫으려면 속성을 빼거나 요소의 open 프로퍼티를 거짓으로 설정합니다.
