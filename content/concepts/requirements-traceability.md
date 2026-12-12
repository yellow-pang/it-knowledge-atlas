---
{
  "id": "requirements-traceability",
  "name": "요구사항 추적성",
  "aliases": [
    "Requirements Traceability",
    "양방향 추적성",
    "요구사항 추적표"
  ],
  "tags": [
    "변경 영향",
    "테스트 근거",
    "요구사항 관리"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "요구사항 추적성은 요구가 생긴 이유와 이를 구현하고 확인한 자료를 연결해 어느 쪽에서든 따라갈 수 있는 성질입니다.",
  "summary": "한 편만 기억하던 기능을 세 편까지 기억하도록 바꾸면 화면과 저장 로직, 검사 항목을 함께 살펴야 합니다. 거꾸로 오래된 테스트에서 출발해 그 테스트가 보호하던 약속도 찾을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "software-requirement"
    },
    {
      "type": "related",
      "id": "acceptance-criteria"
    },
    {
      "type": "related",
      "id": "software-configuration-management"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NASA · SWE-052 Bidirectional Traceability",
      "url": "https://swehb.nasa.gov/spaces/SWEHBVD/pages/102695427/SWE-052+-+Bidirectional+Traceability",
      "checked": "2026-12-12",
      "scope": "3.12.1의 요구사항·설계·코드·검증 간 양방향 연결. 프로젝트 등급별 의무 규정은 예시에 적용하지 않음"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "요구 R1은 마지막 글 하나를 열도록 합니다. 화면 설계 D1과 저장 설계 D2가 R1을 구현하고, 테스트 T1은 R1을 검사합니다. 세 편까지 고르게 하려면 무엇을 검토할까요? T1에서 R1을 찾아가는 이유도 말해 보세요.",
    "answer": "D1의 선택 화면, D2의 보관 범위, T1의 기대 결과를 검토합니다. T1에서 옛 R1로 거슬러 가면 한 편만 확인한 이유를 알 수 있어 기존 동작 중 유지할 부분과 고칠 부분을 가를 수 있습니다."
  }
}
---

요구사항마다 변하지 않는 번호를 붙입니다. R1은 마지막 글 한 편을 다시 여는 기능입니다. 화면 설계 D1, 기록 저장 설계 D2가 이 기능에 관여합니다. 검사 T1에서는 두 편을 차례로 읽은 뒤 두 번째 글이 열리는지 확인합니다.

R1을 세 편 중에서 고르는 기능으로 바꾼다면 연결된 D1과 D2를 찾아갑니다. 화면에 세 자리를 만들어도 저장할 때 이전 기록을 지운다면 한 편밖에 보여 줄 수 없습니다. T1의 검사 범위도 살핍니다.

반대 방향도 유용합니다. T1에서 왜 마지막 글만 고르는지 궁금하다면 T1이 확인한 R1의 당시 버전을 찾아봅니다. 요구가 바뀐 시점과 함께 보면 지금도 필요한 검사인지 판단하기 쉽습니다.

연결 목록에는 빠진 항목도 있을 수 있습니다. T1이 R1에 연결됐다는 사실만으로 테스트가 통과했는지, 세 편을 모두 검사하는지 알 수 없습니다. 바뀐 조건에 맞는 검사 내용과 실행 결과도 확인합니다.
