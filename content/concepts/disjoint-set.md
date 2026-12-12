---
{
  "id": "disjoint-set",
  "name": "서로소 집합 자료구조",
  "aliases": [
    "Union find",
    "Disjoint set union"
  ],
  "tags": [
    "알고리즘",
    "연결성"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "서로소 집합 자료구조는 각 항목이 정확히 한 집합에 속하도록 관리하면서 두 항목이 같은 집합인지 확인하거나 두 집합을 합칩니다.",
  "summary": "각 집합을 대표하는 원소를 찾으면 구성원 전체를 나열하지 않고 소속을 비교할 수 있습니다.",
  "relations": [
    {
      "id": "tree",
      "type": "prerequisite"
    },
    {
      "id": "graph",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Disjoint Set Union - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/data_structures/disjoint_set_union.html",
      "checked": "2026-12-12",
      "scope": "대표 원소 조회와 집합 합치기 및 경로 압축의 원리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "6개 집합에서 서로 다른 집합을 두 번 합친 뒤 같은 집합에 속하는 두 원소로 다시 합치기를 요청했습니다. 몇 집합이 남을까요?",
    "answer": "실제로 합쳐진 횟수는 두 번이므로 4개입니다. 이미 대표가 같다면 집합 수는 더 줄지 않습니다."
  }
}
---

체험 활동에서 A, B, C, D가 처음에는 혼자입니다. A와 B를 한 팀으로, C와 D를 다른 팀으로 합칩니다. 구성원은 부모를 따라가면 각 팀의 대표에 도착하도록 연결합니다.

B와 D가 함께 작업하기로 하면 두 대표를 찾아 한쪽 대표를 다른 쪽 아래에 연결합니다. 이제 A와 C도 같은 대표에 도착하므로 같은 팀입니다. 찾는 동안 거친 원소를 대표와 직접 연결하는 경로 압축은 이후 조회의 이동 횟수를 줄입니다.

대표 이름은 팀을 합치는 순서와 기준에 따라 달라질 수 있습니다. 대표가 특정 사람으로 유지된다고 가정하면 안 됩니다. 이미 합친 팀을 다시 나누는 작업도 기본적인 합치기와 조회만으로는 지원되지 않습니다.
