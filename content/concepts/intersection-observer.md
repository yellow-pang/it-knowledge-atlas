---
{
  "id": "intersection-observer",
  "name": "화면과 요소의 교차 관찰",
  "aliases": [
    "IntersectionObserver"
  ],
  "tags": [
    "브라우저 렌더링"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "IntersectionObserver는 대상이 기준 영역과 겹치는 비율이 지정한 경계를 지날 때 비동기로 알려 줍니다.",
  "summary": "문서 전체를 스크롤하는지 특정 패널 안에서 움직이는지에 맞춰 기준을 정합니다. 영역의 겹침만으로 사용자가 실제로 읽었는지는 알 수 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-overflow"
    },
    {
      "type": "related",
      "id": "image-lazy"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Intersection Observer API - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API",
      "checked": "2026-12-12",
      "scope": "기준 영역과 교차 비율"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "교차 비율이 0.5를 넘었다는 기록으로 글을 절반 읽었다고 볼 수 있을까요?",
    "answer": "대상 면적 중 기준 영역과 겹치는 비율을 뜻합니다. 읽은 문장의 수나 실제로 집중한 시간은 알려 주지 않습니다."
  }
}
---

알림 패널 안에 긴 목록이 있고 맨 끝에 작은 표시 요소를 두었습니다. 끝이 가까워질 때만 다음 20건을 요청하려 합니다. 페이지 전체가 아니라 패널 안에서 스크롤합니다.

패널을 root로 두고 아래쪽 rootMargin을 200픽셀 늘리면 표시 요소가 화면에 닿기 조금 전부터 교차할 수 있습니다. 첫 관찰에서도 알림이 올 수 있어 isIntersecting을 검사합니다.

요청 중에 경계를 다시 넘으면 같은 페이지를 두 번 가져올 수 있습니다. 다음 페이지 번호와 요청 중인 상태를 확인하고 마지막 쪽에 도달하면 관찰을 끝냅니다.
