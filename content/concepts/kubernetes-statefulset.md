---
{
  "id": "kubernetes-statefulset",
  "name": "Kubernetes 스테이트풀셋",
  "aliases": [
    "StatefulSet",
    "상태 저장 워크로드"
  ],
  "tags": [
    "안정된 식별자",
    "지속 저장소"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "스테이트풀셋은 순번에 따른 파드의 고유한 식별자를 유지하며 필요할 때 그 식별자에 대응하는 저장 공간을 다시 연결하는 Kubernetes 리소스입니다.",
  "summary": "어느 복제본이 돌아왔는지가 중요한 서비스에서 사용합니다. 같은 순번을 이어받은 새 파드도 실제 객체나 IP 주소는 달라질 수 있습니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-service",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · StatefulSets",
      "url": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/",
      "scope": "파드의 순번과 안정된 네트워크 식별자, 볼륨 요청 템플릿 및 재배치 시 저장 공간 연결",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "각 서버가 임시 파일만 사용하고 어느 복제본이 요청을 처리해도 됩니다. 순번별 저장 공간이 꼭 필요할까요?",
    "answer": "복제본끼리 서로 교체해도 된다면 고유 순번을 유지할 이유가 약합니다. 일반적인 Deployment로 원하는 수를 유지하는 방법을 검토할 수 있습니다."
  }
}
---

세 대가 역할을 나눠 맡는 검색 서비스를 index-0, index-1, index-2로 구성했습니다. 각 서버가 서로 다른 색인을 저장합니다. index-1이 놓였던 노드가 교체돼도 다른 서버의 색인을 무작위로 연결하면 안 됩니다.

스테이트풀셋에서 볼륨 요청 템플릿을 사용하면 순번마다 따로 저장 공간을 요청할 수 있습니다. 저장소가 유지되고 새 노드에 연결 가능하다면 대체 파드는 같은 index-1 이름과 그 순번에 대응하는 저장 공간을 이어받습니다.

이 동작이 index-1의 데이터를 다른 두 서버에 자동 복사해 주지는 않습니다. 저장소 장애에 대비하려면 애플리케이션이나 저장 계층에서 복제와 복구를 설계합니다. 이름이 유지돼도 현재 IP를 알아내는 과정은 필요합니다.
