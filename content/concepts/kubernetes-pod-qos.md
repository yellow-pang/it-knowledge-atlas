---
{
  "id": "kubernetes-pod-qos",
  "name": "Kubernetes 파드의 서비스 품질 등급",
  "aliases": [
    "Pod QoS",
    "Guaranteed",
    "Burstable",
    "BestEffort"
  ],
  "tags": [
    "자원 요청",
    "노드 압박"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "파드의 서비스 품질 등급은 CPU와 메모리의 요청 및 한도 설정에 따라 Kubernetes가 분류하는 자원 관리상의 구분입니다.",
  "summary": "일반적인 컨테이너별 설정에서는 요청과 한도를 똑같이 둔 경우, 일부만 정한 경우, 모두 생략한 경우를 구분합니다. 등급만으로 축출 순서를 단정할 수는 없습니다.",
  "relations": [
    {
      "id": "kubernetes-resource-request",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-resource-limit",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Pod Quality of Service Classes",
      "url": "https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/",
      "scope": "컨테이너별 CPU 및 메모리 요청과 한도에 따른 세 등급의 기준",
      "checked": "2026-12-12"
    },
    {
      "title": "Kubernetes · Node-pressure Eviction",
      "url": "https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/",
      "scope": "노드 압박 시 요청 초과와 우선순위에 따른 축출 판단",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "주 앱에는 두 자원의 동일한 요청과 한도가 있지만 보조 컨테이너에 아무 설정도 없습니다. 컨테이너별 기준에서 등급은 무엇일까요?",
    "answer": "모든 컨테이너가 Guaranteed 조건을 갖추지 않았고 주 앱에는 자원 설정이 있으므로 Burstable입니다."
  }
}
---

파드 단위 자원 설정은 사용하지 않고 컨테이너마다 자원을 정하는 예입니다. 컨테이너 하나가 CPU 요청과 한도를 각각 500m, 메모리 요청과 한도를 각각 256Mi로 둔 파드를 생각해 봅니다. 두 자원 모두 양수이고 각 요청과 한도가 같으므로 이 파드는 Guaranteed에 해당합니다.

같은 설정에서 CPU 한도만 1000m로 올리면 요청과 상한이 달라 Burstable로 바뀝니다. 모든 컨테이너에 CPU와 메모리 요청 및 한도가 전혀 없으면 BestEffort입니다. 비교할 때는 기본값 적용이 끝난 실제 설정을 봅니다.

노드에서 메모리가 부족하면 요청량을 초과했는지와 파드 우선순위, 초과 정도 등이 축출 판단에 쓰입니다. 등급은 위험을 이해하는 단서입니다. 이름이 Guaranteed라고 해서 어떤 상황에서도 중단되지 않는다고 해석할 수는 없습니다.
