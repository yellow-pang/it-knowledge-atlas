---
{
  "id": "kubernetes-endpoint-slice",
  "name": "서비스의 엔드포인트슬라이스",
  "aliases": [
    "EndpointSlice",
    "엔드포인트 조각"
  ],
  "tags": [
    "서비스 대상",
    "준비 상태"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "EndpointSlice는 Kubernetes 서비스가 연결할 실제 네트워크 목적지의 주소와 포트, 준비 상태 등을 나누어 담는 객체입니다.",
  "summary": "대상이 많으면 한 서비스에 여러 조각이 연결될 수 있습니다. 파드 수와 서비스가 현재 연결할 수 있는 대상 수는 다를 수 있습니다.",
  "relations": [
    {
      "id": "kubernetes-service",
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
      "title": "Kubernetes · EndpointSlices",
      "url": "https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/",
      "scope": "서비스와 엔드포인트 조각의 레이블 연결, 분할 기준과 ready 조건, 중복 주소 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기본 설정에서 101개 주소를 가진 서비스의 첫 조각에 100개만 보입니다. 남은 하나가 사라졌다고 판단해도 될까요?",
    "answer": "같은 서비스에 속한 다른 조각도 확인해야 합니다. 모든 조각에서 주소를 모아 중복과 준비 상태를 확인한 뒤 판단합니다."
  }
}
---

행사 예약 서비스에 파드가 240개 있습니다. 변경이 잦은 배포 중에 파드 하나가 교체될 때마다 모든 주소를 담은 거대한 목록을 다시 배포하면 이를 지켜보는 구성 요소들의 처리량도 커집니다.

기본적으로 제어 구성 요소는 한 EndpointSlice에 목적지를 최대 100개씩 담도록 관리합니다. 240개가 모두 포함되려면 적어도 세 조각이 필요합니다. 바뀐 주소가 속한 조각을 중심으로 갱신할 수 있습니다.

서비스 이름을 표시하는 레이블로 관련 조각을 모두 찾아야 합니다. 갱신 중에는 같은 목적지가 여러 조각에 잠시 보일 수 있고 준비 상태도 다릅니다. 한 조각의 행 수만 보고 전체 요청 처리 규모를 판단하지 않습니다.
