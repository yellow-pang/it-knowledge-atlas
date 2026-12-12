---
{
  "id": "kubernetes-daemonset",
  "name": "Kubernetes 데몬셋",
  "aliases": [
    "DaemonSet",
    "노드별 파드"
  ],
  "tags": [
    "노드 관리",
    "로그 수집"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "데몬셋은 조건에 맞는 노드마다 지정한 파드가 동작하도록 유지하는 Kubernetes 리소스입니다.",
  "summary": "필요한 복제본 수가 요청량보다 대상 노드의 수에 따라 결정될 때 유용합니다. 특정 종류의 노드만 대상으로 좁힐 수도 있습니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-label-selector",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · DaemonSet",
      "url": "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/",
      "scope": "대상 노드마다 파드를 유지하는 동작과 노드 선택 및 추가·제거 시 변화",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "열 대 중 그래픽 장치가 붙은 세 대에서만 온도를 읽고 싶습니다. 데몬셋에 무엇을 지정해야 할까요?",
    "answer": "해당 세 노드를 식별하는 레이블을 두고 그 레이블과 일치하는 노드만 선택합니다. 노드별 배치가 유지되는지도 확인합니다."
  }
}
---

클러스터에 서버 여섯 대가 있고 각 서버에서 자기 디스크 사용량을 읽어 중앙으로 보내야 합니다. 수집기 여섯 개를 임의의 위치에 실행하면 한 서버에 둘이 몰리고 다른 서버는 빠질 수 있습니다.

데몬셋은 각 대상 노드에 맞는 수집기 파드를 만들도록 관리합니다. 대상에 해당하는 서버 두 대가 추가되면 새 노드에도 파드가 필요해집니다. 특정 장비가 있는 노드만 수집하려면 노드의 표시를 조건으로 사용할 수 있습니다.

대상이 여덟 대라고 해서 지금 당장 여덟 파드가 정상 실행 중이라는 뜻은 아닙니다. 이미지 가져오기나 자원 확보가 늦어질 수 있습니다. 실제 동작을 판단할 때는 대상 노드 수와 준비된 파드 수를 따로 확인합니다.
