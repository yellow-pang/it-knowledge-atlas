---
{
  "id": "polygon-area",
  "name": "신발끈 공식과 다각형 넓이",
  "aliases": [
    "Shoelace formula",
    "부호 있는 다각형 면적"
  ],
  "tags": [
    "알고리즘",
    "계산 기하"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "신발끈 공식은 다각형의 경계를 따라 이웃한 두 꼭짓점의 좌표를 교차해 곱하고 그 차이를 합쳐 넓이를 구합니다.",
  "summary": "각 변과 원점이 만드는 삼각형에 방향에 따른 부호를 붙이면 바깥으로 겹친 넓이를 상쇄할 수 있습니다.",
  "relations": [
    {
      "id": "point-orientation",
      "type": "prerequisite"
    },
    {
      "id": "convex-hull",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Finding area of simple polygon in O(N) - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/geometry/area-of-simple-polygon.html",
      "checked": "2026-12-12",
      "scope": "단순 다각형의 각 변과 기준점이 만드는 부호 있는 삼각형 넓이의 합"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 다각형의 경계를 반대 방향으로 읽으면 좌표 계산의 합과 최종 넓이는 어떻게 달라질까요?",
    "answer": "각 변의 시작과 끝이 바뀌어 합의 부호가 뒤집힙니다. 마지막에 절댓값을 취하므로 넓이는 같습니다."
  }
}
---

지도에서 경계가 (1, 1), (4, 1), (4, 3), (1, 3) 순으로 이어지는 땅의 넓이를 구합니다. 각 변마다 시작점의 x와 끝점의 y를 곱한 값에서 시작점의 y와 끝점의 x를 곱한 값을 뺍니다.

첫 변은 1×1에서 1×4를 빼서 -3입니다. 나머지 세 변은 8, 9, -2입니다. 마지막 점에서 첫 점으로 돌아가는 변까지 포함했습니다. 네 수의 합은 12이므로 절댓값을 취한 뒤 2로 나누면 넓이는 6입니다.

각 변에서 미리 절댓값을 취하면 상쇄가 사라집니다. 꼭짓점을 무작위 순서로 나열해도 같은 경계가 되지 않습니다. 이 방식으로 일반적인 넓이를 구하려면 변이 서로 교차하지 않는 단순 다각형을 경계 순으로 입력합니다.
