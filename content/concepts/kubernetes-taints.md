---
{
  "id": "kubernetes-taints",
  "name": "Kubernetes 테인트와 톨러레이션",
  "aliases": [
    "Taint",
    "Toleration",
    "NoSchedule"
  ],
  "tags": [
    "노드 제한",
    "배치 허용"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "테인트는 노드가 특정 파드의 배치를 제한하도록 하는 표시이고 톨러레이션은 파드가 그 제한을 감수할 수 있음을 나타내는 설정입니다.",
  "summary": "제한을 통과할 수 있어도 반드시 그 노드에 배치되지는 않습니다. 전용 장비를 쓰게 하려면 다른 파드를 제한하는 조건과 대상 파드가 장비를 선택하는 조건을 함께 봅니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-node-affinity",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Taints and Tolerations",
      "url": "https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/",
      "scope": "테인트 일치 조건과 NoSchedule, PreferNoSchedule, NoExecute의 기존 및 신규 파드 적용 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "맞는 톨러레이션을 추가했는데 파드가 여전히 대기합니다. 무엇을 더 확인해야 할까요?",
    "answer": "다른 남은 테인트와 필수 선택 조건, 그 노드에서 할당 가능한 자원을 확인합니다. 하나의 제한을 통과해도 나머지 조건은 유지됩니다."
  }
}
---

연구팀이 고가의 장치가 달린 노드를 일반 웹 작업에 쓰지 않으려 합니다. 해당 노드에 NoSchedule 효과가 있는 테인트를 두면 대응하는 톨러레이션이 없는 새 파드는 일반 스케줄러를 통해 그곳에 배치되지 않습니다.

연구용 파드에 맞는 톨러레이션을 주면 그 제한을 통과할 수 있습니다. 그래도 장치가 없는 다른 노드가 후보로 남을 수 있으므로 해당 장비가 필수라면 장비를 표시하는 노드 레이블에 대한 필수 조건도 둡니다.

NoSchedule을 새로 붙여도 이미 동작하던 파드가 그 이유만으로 쫓겨나지는 않습니다. 실행 중인 파드에도 적용하는 NoExecute와 구별합니다. 당장 비우려는지 앞으로 새 배치만 막으려는지에 따라 결과가 달라집니다.
