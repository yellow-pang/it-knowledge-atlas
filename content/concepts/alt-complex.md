---
{
  "id": "alt-complex",
  "name": "차트의 긴 설명",
  "aliases": [
    "Complex Images"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "복잡한 그림의 긴 설명은 짧은 문구에 담기 힘든 값과 관계를 표나 문단으로 풀어 쓴 자료입니다.",
  "summary": "차트를 무엇에 쓰는지 짧게 알리고 세부 수치와 추세를 읽을 경로를 제공합니다. 독자가 직접 비교해야 하는 항목을 남깁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "alt-informative"
    },
    {
      "type": "related",
      "id": "html-link"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Complex Images | Web Accessibility Initiative (WAI) | W3C",
      "url": "https://www.w3.org/WAI/tutorials/images/complex/",
      "checked": "2026-12-12",
      "scope": "짧은 대체 텍스트와 상세 설명"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "세 지역의 월별 판매량을 그래프로 비교합니다. 짧은 설명에 ‘동부가 최고’라고만 적으면 무엇이 빠지나요?",
    "answer": "다른 지역의 값과 시기별 변화가 빠집니다. 그래프의 비교 대상을 밝히고 지역별 월별 수치 표와 중요 변화를 제공합니다."
  }
}
---

강의 신청자가 월요일 20명, 화요일 35명, 수요일 25명인 막대그래프가 있습니다. ‘신청자가 늘었다’라고만 쓰면 화요일을 정점으로 줄어든 사실이 사라집니다.

그림에는 ‘월~수 강의 신청자 수, 자세한 수치는 아래 표 참고’라고 적습니다. 바로 뒤에 날짜와 인원 열을 둔 표를 놓고 화요일에 가장 많았다는 해석을 덧붙입니다.

이제 그림을 감춰도 전날과 몇 명 차이인지 구할 수 있습니다. 값이 많아 다른 페이지에 설명을 두었다면 그림 가까이에 그 자료로 가는 링크를 둡니다.
