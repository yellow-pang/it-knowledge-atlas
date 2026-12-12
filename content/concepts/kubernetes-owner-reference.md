---
{
  "id": "kubernetes-owner-reference",
  "name": "Kubernetes 소유자 참조",
  "aliases": [
    "Owner Reference",
    "ownerReferences"
  ],
  "tags": [
    "종속 객체",
    "수명 관리"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Kubernetes의 소유자 참조는 종속 객체가 수명 관리에 관계된 상위 객체의 종류와 이름, 고유 식별자 등을 기록하는 연결 정보입니다.",
  "summary": "두 객체가 같은 레이블을 갖는다는 사실은 소유 관계의 증거가 아닙니다. 삭제 뒤 어떤 객체가 함께 정리될지 살피려면 소유자 참조와 삭제 방식을 확인합니다.",
  "relations": [
    {
      "id": "kubernetes-namespace",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-label-selector",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Owners and Dependents",
      "url": "https://kubernetes.io/docs/concepts/overview/working-with-objects/owners-dependents/",
      "scope": "소유자 참조의 이름 및 UID, 네임스페이스 제약과 레이블 선택의 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 레이블을 가진 두 파드가 서로 다른 배포 작업에서 생겼는지 어떻게 구별할까요?",
    "answer": "각 파드의 소유자 참조를 보고 상위 객체의 종류와 UID를 비교합니다. 필요하면 그 상위 객체의 참조도 따라갑니다."
  }
}
---

같은 앱 이름을 가진 파드 여러 개를 서비스가 선택하고 있습니다. 이 파드들을 실제로 만든 객체는 복제본 수를 관리하는 ReplicaSet입니다. 서비스에 연결된다는 이유로 서비스가 파드의 소유자가 되지는 않습니다.

파드의 ownerReferences에서 ReplicaSet의 이름과 UID를 확인하면 어떤 객체가 파드를 관리하는지 추적할 수 있습니다. 예전 관리 객체를 지우고 같은 이름으로 새로 만들어도 두 객체의 UID는 다릅니다.

네임스페이스에 속한 소유자와 그 종속 객체는 같은 네임스페이스 안에 있어야 합니다. 삭제 시 종속 객체를 남기는 정책도 있으므로 참조가 있다는 이유만으로 모든 관련 자료가 즉시 함께 사라진다고 판단하지 않습니다.
