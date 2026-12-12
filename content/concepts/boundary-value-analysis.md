---
{
  "id": "boundary-value-analysis",
  "name": "경계값 분석",
  "aliases": [
    "Boundary Value Analysis",
    "BVA",
    "경계값 테스트",
    "경계값분석"
  ],
  "tags": [
    "2값 경계값 분석",
    "블랙박스 테스트",
    "범위 검사"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "경계값 분석은 순서가 있는 값들을 처리 규칙별로 나눈 뒤 규칙이 바뀌는 경계와 그 주변을 집중적으로 시험하는 기법입니다.",
  "summary": "대출 기간을 30일까지 허용하려다가 ‘30일 미만’으로 구현하면 15일은 통과하고 31일도 제대로 거절됩니다. 이 오류를 드러내는 값은 정확히 30일입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "equivalence-partitioning"
    },
    {
      "type": "related",
      "id": "check-constraint"
    },
    {
      "type": "compare",
      "id": "equivalence-partitioning"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "ISTQB · CTFL Syllabus v4.0.1",
      "url": "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf",
      "checked": "2026-12-12",
      "scope": "4.2.2 Boundary Value Analysis의 순서가 있는 분할, 인접 그룹에서 가장 가까운 값까지 확인하는 2값 기법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "정수 점수가 60 이상 100 이하면 통과하고 나머지는 거절됩니다. 두 기준에서 각각 경계 양쪽의 가장 가까운 정수를 골라 결과를 말하세요. 구현이 60 초과 100 이하라면 어느 값이 오류를 드러낼까요?",
    "answer": "59는 거절, 60은 통과, 100은 통과, 101은 거절입니다. 구현이 60을 포함하지 않으므로 60에서 기대와 다른 거절이 나옵니다."
  }
}
---

대출 기간이 정수로 들어오고 1일부터 30일까지 허용됩니다. 정수들을 크기순으로 늘어놓으면 0과 1 사이, 30과 31 사이에서 판정이 달라집니다.

2값 경계값 분석에서는 경계를 사이에 둔 두 그룹에서 가장 가까운 값을 짝으로 고릅니다. 아래쪽에서는 0을 거절하고 1을 받아야 합니다. 위쪽에서는 30을 받고 31을 거절해야 합니다.

개발자가 ‘30일 이하’를 ‘30일 미만’으로 옮겼다고 합시다. 15일도 허용하고 31일도 거절하므로 이 두 가지만 보면 정상입니다. 그러나 30일을 넣으면 허용돼야 하는 마지막 값이 빠진 사실을 알 수 있습니다.

최소값과 최대값을 제대로 처리해도 가운데 값에서만 오류가 생길 수 있습니다. 예컨대 14일 대출에는 별도의 연장 규칙이 적용된다면 그 조건에 맞춘 시험이 필요합니다.
