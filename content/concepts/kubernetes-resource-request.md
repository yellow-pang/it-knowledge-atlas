---
{
  "id": "kubernetes-resource-request",
  "name": "Kubernetes 자원 요청량",
  "aliases": [
    "Resource Requests",
    "CPU Request"
  ],
  "tags": [
    "파드 배치",
    "할당 가능량"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "자원 요청량은 Kubernetes가 파드를 배치할 때 노드에 어느 정도의 CPU나 메모리 여유가 필요한지 계산하는 기준입니다.",
  "summary": "현재 사용률이 낮아도 이미 다른 파드에 배정한 요청량이 크면 새 파드를 받아들이기 어렵습니다. 요청량이 곧 사용 상한이 되는 것도 아닙니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Resource Management for Pods and Containers",
      "url": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
      "scope": "요청량을 기준으로 한 노드 선택과 CPU 단위, 여유 자원 사용 가능성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기존 CPU 요청 합계가 750m이고 할당 가능량은 1000m입니다. 새 파드의 요청 250m가 CPU 기준으로 들어갈까요?",
    "answer": "합계가 1000m로 해당 한도에 맞습니다. 메모리와 다른 배치 조건까지 충족했는지는 따로 확인해야 합니다."
  }
}
---

파드에 할당 가능한 CPU가 2개인 노드에서 기존 파드가 합계 1700m를 요청했습니다. CPU 단위 1000m는 CPU 한 개 분량입니다. 요청량 기준으로 남은 몫은 2000m에서 1700m를 뺀 300m입니다.

새 파드가 500m를 요청하면 일반적인 배치 조건을 충족하지 못합니다. 기존 파드가 지금은 100m만 사용하고 있더라도 나중에 더 쓸 수 있으므로 스케줄러는 현재 사용량만 보고 새 파드를 배치하지 않습니다.

반대로 300m를 요청한 파드도 노드에 여유가 있고 별도 상한에 걸리지 않으면 더 많은 CPU를 사용할 수 있습니다. 실제 관측량과 요청량을 비교하되 평소 평균뿐 아니라 가장 바쁜 때와 시작 때의 부하도 함께 살핍니다.
