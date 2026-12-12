---
{
  "id": "point-orientation",
  "name": "세 점의 회전 방향 판정",
  "aliases": [
    "CCW 판정",
    "Point orientation"
  ],
  "tags": [
    "알고리즘",
    "계산 기하"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "세 점의 회전 방향 판정은 첫 점에서 둘째 점을 향해 볼 때 셋째 점이 왼쪽인지 오른쪽인지 또는 한 직선 위인지 구하는 연산입니다.",
  "summary": "두 벡터의 성분을 교차해 곱한 값의 차이로 방향과 삼각형의 넓이를 함께 알 수 있습니다.",
  "relations": [
    {
      "id": "conditional-branch",
      "type": "prerequisite"
    },
    {
      "id": "ordered-list",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Algorithms for Competitive Programming · oriented triangle area",
      "url": "https://cp-algorithms.com/geometry/oriented-triangle-area.html",
      "checked": "2026-12-12",
      "scope": "두 벡터의 행렬식으로 얻는 부호 있는 넓이와 세 점의 방향"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A(0, 0)에서 B(2, 0)를 향합니다. C(5, 0)의 판정값이 0이면 C가 선분 AB 안에 있다고 할 수 있나요?",
    "answer": "한 직선에 놓였다는 뜻만 알 수 있습니다. C의 x좌표 5가 선분의 범위를 넘으므로 선분 밖입니다."
  }
}
---

오른쪽이 x축의 양의 방향이고 위쪽이 y축의 양의 방향인 지도에서 A(1, 1), B(4, 1), C(2, 3)을 표시합니다. A를 출발점으로 삼으면 B까지의 벡터는 (3, 0), C까지는 (1, 2)입니다.

첫 벡터의 x성분과 둘째의 y성분을 곱한 뒤 반대 조합을 뺍니다. 3×2에서 0×1을 뺀 6은 양수이므로 C는 진행 방향 왼쪽에 있습니다. 세 점이 만드는 삼각형의 넓이는 절댓값의 절반인 3입니다.

값이 음수이면 오른쪽이고 0이면 한 직선에 놓입니다. 화면 좌표처럼 아래쪽으로 갈수록 y가 커지는 환경에서는 같은 수치의 부호가 화면에서 가리키는 회전 방향이 달라집니다. 좌표계의 방향부터 확인합니다.
