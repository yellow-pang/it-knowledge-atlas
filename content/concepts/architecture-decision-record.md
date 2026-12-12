---
{
  "id": "architecture-decision-record",
  "name": "아키텍처 결정 기록",
  "aliases": [
    "Architecture Decision Record",
    "ADR",
    "아키텍처 결정문"
  ],
  "tags": [
    "설계 근거",
    "결정 이력",
    "대안 검토"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "아키텍처 결정 기록(ADR)은 중요한 설계 선택 한 가지를 당시 상황, 선택 이유, 결정 상태와 예상 결과에 연결해 남기는 짧은 문서입니다.",
  "summary": "팀이 예전에 검색을 서버에서만 처리한 까닭을 알면, 오프라인 학습이 필요해진 뒤에도 그 선택을 유지할지 판단할 수 있습니다. 결정을 바꾼 뒤에는 새 기록에서 과거의 근거까지 따라갈 수 있게 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "software-architecture"
    },
    {
      "type": "related",
      "id": "software-configuration-management"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Michael Nygard · Documenting Architecture Decisions",
      "url": "https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions",
      "checked": "2026-12-12",
      "scope": "Context, Decision, Status, Consequences와 이전 결정 대체 기록 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "ADR 3에서 최신 제목을 바로 반영하려고 서버 검색만 쓰기로 했습니다. 이후 오프라인에서 저장한 글도 찾을 수 있도록 기기 검색을 추가하기로 확정했습니다. 이전 문서의 상태와 새 문서의 내용은 어떻게 정리할까요?",
    "answer": "ADR 3은 새 결정으로 대체됐다고 표시하고 새 기록을 연결합니다. 새 기록에는 오프라인 요구와 승인된 기기 검색 범위를 적고, 통신이 없어도 검색할 수 있는 장점과 제목 갱신이 필요하다는 부담을 함께 남깁니다."
  }
}
---

새로 합류한 개발자가 묻습니다. “휴대전화에 제목을 저장하면 검색이 편할 텐데 왜 매번 서버에 보내나요?” 현재 코드만으로는 예전 팀이 무엇을 우선했는지 알기 어렵습니다.

기록의 배경 항목에는 한 기기에서 제목을 고치면 다른 기기에서도 곧바로 확인할 수 있어야 했다는 사정을 적습니다. 결정에는 연결된 상태에서 서버의 제목 목록만 검색하기로 했다고 적습니다.

그 결과 기기마다 제목 목록을 따로 맞출 필요가 줄었습니다. 대신 연결이 없으면 검색할 수 없습니다. 장점과 비용을 함께 적으면 다음 사람이 어떤 요구가 바뀌었는지 찾기 쉽습니다.

새 요구에 맞춰 대안을 제안해도 승인 전에는 기존 결정이 유효합니다. 대안이 채택되면 새 문서에 근거와 결과를 남기고, 이전 기록에 대체 상태와 새 문서 번호를 적습니다. 이렇게 하면 과거 버전의 동작도 설명할 수 있습니다.
