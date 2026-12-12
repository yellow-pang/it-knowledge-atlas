---
{
  "id": "openspec-change",
  "name": "OpenSpec의 변경 제안과 동작 명세",
  "aliases": [
    "OpenSpec",
    "spec-driven development",
    "명세 주도 개발"
  ],
  "tags": [
    "2026 기술 실습",
    "변경 영향 실습",
    "Star 실습",
    "스타 실습",
    "OpenSpec",
    "Fission-AI/OpenSpec"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "OpenSpec은 한 변경의 목적, 기대 동작, 구현 설계, 작업 목록을 구분해 관리하는 명세 중심 개발 도구입니다.",
  "summary": "‘학습 복귀 버튼 추가’만으로는 무엇이 보존돼야 하는지 알 수 없습니다. 답안이 남아 있어야 한다는 조건을 사용자가 확인할 수 있는 문장으로 적습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "acceptance-criteria"
    },
    {
      "type": "related",
      "id": "requirements-traceability"
    },
    {
      "type": "related",
      "id": "architecture-decision-record"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenSpec · Workflow",
      "url": "https://github.com/Fission-AI/OpenSpec",
      "checked": "2026-12-12",
      "scope": "변경 폴더에서 proposal, specs, design, tasks가 담당하는 내용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "‘저장 버튼 구현’은 끝났지만 답안 저장만으로 복습일이 바뀌었습니다. 같은 실수를 잡을 명세와 작업을 하나씩 적어 보세요.",
    "answer": "명세에는 답안만 저장했을 때 기존 복습일이 유지된다고 적습니다. 작업에는 저장 전후의 복습일을 비교하는 검사를 추가합니다."
  }
}
---

문제를 풀다 선행 글을 찾는 동안 입력한 답이 사라졌다고 합시다. 변경 제안인 proposal에는 왜 그 문제를 고쳐야 하는지와 어느 화면까지 다룰지 적습니다.

specs에는 ‘답에 트리라고 입력하고 선행 글을 읽은 뒤 학습 복귀를 누르면 기존 입력란에 트리가 남는다’처럼 관찰할 수 있는 상황과 결과를 적습니다. 새로고침까지 보장할지는 별도 조건입니다.

design에는 기존 입력 화면 위에 지도를 열어 입력란을 유지하는 방법을 적을 수 있습니다. tasks에는 지도 열기 구현, 닫은 뒤 초점 복원, 입력값 확인처럼 마칠 일을 적습니다.

나중에 지도 구현을 바꾸더라도 답이 남는다는 약속은 그대로 시험할 수 있습니다. 팀원이 설계 문서를 보지 않고도 성공 여부를 판정할 수 있는지 읽어 보세요.
