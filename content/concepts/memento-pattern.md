---
{
  "id": "memento-pattern",
  "name": "메멘토 패턴",
  "aliases": [
    "Memento Pattern"
  ],
  "tags": [
    "행동 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "메멘토 패턴은 객체가 내부 상태를 외부에 낱낱이 공개하지 않고 저장했다가 필요할 때 복원할 수 있도록 합니다.",
  "summary": "상태의 의미를 아는 객체가 저장과 복원을 맡고 이력을 관리하는 쪽은 저장본을 보관합니다. 어느 시점과 범위까지 복원할지 정해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "information-hiding"
    },
    {
      "type": "related",
      "id": "command-pattern"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Memento",
      "url": "https://refactoring.guru/design-patterns/memento",
      "checked": "2026-12-12",
      "scope": "내부 표현과 상태 복원"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "문서 본문은 돌아왔는데 선택한 범위가 엉뚱합니다. 저장본 설계에서 무엇을 확인할까요?",
    "answer": "선택 범위도 되살려야 하는 상태인지 확인합니다. 본문과 같은 시점의 선택 정보를 기록하거나 복원 뒤 재계산하는 규칙이 필요합니다."
  }
}
---

도표 편집기에 자동 정렬을 적용했더니 상자 여섯 개의 위치와 연결선 모양이 모두 바뀌었습니다. 이동을 하나씩 거꾸로 계산하기보다 실행 직전의 배치를 보관하는 방법을 생각합니다.

편집기가 복원에 필요한 상태를 저장본으로 만듭니다. 이력 목록은 그 안의 좌표를 직접 바꾸지 않고 보관합니다. 취소 요청이 오면 편집기가 저장본을 받아 배치를 되살립니다.

저장본이 현재 사용하는 좌표 배열을 그대로 가리키면 과거 값도 함께 바뀔 수 있습니다. 독립성을 확보하고, 사진처럼 큰 데이터까지 매번 복제할 때 드는 비용을 고려해 이력의 범위를 정합니다.
