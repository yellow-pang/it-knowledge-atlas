---
{
  "id": "convex-hull",
  "name": "볼록 껍질",
  "aliases": [
    "Convex hull",
    "볼록 포락선"
  ],
  "tags": [
    "알고리즘",
    "계산 기하"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "평면 점들의 볼록 껍질은 모든 점을 포함하는 가장 작은 볼록한 영역입니다.",
  "summary": "두 점을 이은 선분이 그 영역 안에 머물러야 하므로 안쪽으로 움푹 들어가는 경계는 남지 않습니다.",
  "relations": [
    {
      "id": "point-orientation",
      "type": "prerequisite"
    },
    {
      "id": "sorting",
      "type": "related"
    },
    {
      "id": "stack",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Convex hull construction - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/geometry/convex-hull.html",
      "checked": "2026-12-12",
      "scope": "정렬한 점에서 위아래 경계를 만드는 단조 사슬 알고리즘과 일직선인 점 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서로 다른 다섯 점이 모두 한 직선 위에 있습니다. 꼭짓점만 필요하다면 볼록 껍질을 어떤 점들로 표현할까요?",
    "answer": "양 끝의 두 점입니다. 그 사이 선분에 나머지 세 점이 모두 들어갑니다."
  }
}
---

운동장에 깃발을 (0, 0), (4, 0), (4, 3), (0, 3), (2, 1)에 세웠습니다. 바깥에서 끈을 팽팽하게 조이면 사각형 모서리 네 곳에만 닿고 안쪽 깃발은 경계에 나타나지 않습니다.

단조 사슬 알고리즘은 점을 x좌표와 y좌표 순으로 정렬한 뒤 위아래 경계를 만듭니다. 한쪽 경계의 점을 차례로 쌓으며 새 점까지 포함한 마지막 세 점이 필요한 회전 방향을 어기면 가운데 점을 빼고 다시 검사합니다.

(2, 0)에 깃발을 더 세우면 끈에는 닿지만 모서리가 늘지는 않습니다. 경계 위의 모든 점이 필요한지 꼭짓점만 필요한지에 따라 회전 판정값이 0인 점을 남길지 정해야 합니다.
