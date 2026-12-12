---
{
  "id": "kubernetes-pod-anti-affinity",
  "name": "Kubernetes 파드 분산 조건",
  "aliases": [
    "Pod Anti-Affinity",
    "파드 안티 어피니티"
  ],
  "tags": [
    "장애 범위",
    "토폴로지 키"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "파드 안티 어피니티는 특정 레이블을 가진 다른 파드와 같은 위치에 새 파드를 배치하지 않도록 제한하거나 분산을 선호하게 하는 조건입니다.",
  "summary": "같은 위치가 한 노드인지 하나의 가용 영역인지는 토폴로지 키로 정합니다. 피하려는 장애의 범위에 맞춰 기준을 골라야 합니다.",
  "relations": [
    {
      "id": "kubernetes-node-affinity",
      "type": "prerequisite"
    },
    {
      "id": "availability-zone",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Assigning Pods to Nodes",
      "url": "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/",
      "scope": "파드 간 안티 어피니티가 참조하는 파드 레이블과 topologyKey, 필수 및 선호 제약",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 지역에 파드 둘이 배치됐는데 노드 분산 조건이 위반된 것일까요?",
    "answer": "토폴로지 키가 호스트 이름이라면 서로 다른 두 노드는 같은 지역 안에 있어도 조건을 만족할 수 있습니다."
  }
}
---

결제 서비스의 복제본 세 개를 서로 다른 서버에 두려고 합니다. 파드 레이블로 결제 서비스를 찾고 토폴로지 키로 노드의 호스트 이름을 사용합니다. 필수 분산 조건이라면 이미 결제 파드가 있는 노드는 후보에서 빠집니다.

사용할 수 있는 노드가 두 대뿐이라면 세 번째 복제본은 기다리게 됩니다. 반대로 조건을 선호로 정하면 같은 노드에 둘이 올라갈 수 있습니다. 복제본 수를 당장 채우는 일과 장애 시 함께 멈출 위험을 비교합니다.

노드 세 대가 모두 같은 가용 영역에 있으면 노드별 분산만으로 영역 전체 장애에 대비할 수는 없습니다. 영역 기준이 필요하면 해당 레이블이 노드에 일관되게 붙었는지와 클러스터가 허용하는 조건을 확인합니다.
