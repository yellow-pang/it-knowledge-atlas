---
{
  "id": "kubernetes-headless-service",
  "name": "클러스터 IP 없는 서비스",
  "aliases": [
    "Headless Service",
    "헤드리스 서비스"
  ],
  "tags": [
    "DNS 응답",
    "직접 연결"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "헤드리스 서비스는 대표 클러스터 IP를 할당하지 않고 클라이언트가 실제 대상 주소를 찾아 연결할 수 있도록 하는 Kubernetes 서비스입니다.",
  "summary": "레이블 선택자가 있는 경우 클러스터 DNS에서 여러 파드 주소를 받을 수 있습니다. 어떤 주소에 연결하고 다시 시도할지는 클라이언트가 고려해야 합니다.",
  "relations": [
    {
      "id": "kubernetes-service",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-statefulset",
      "type": "related"
    },
    {
      "id": "dns-address-records",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Service",
      "url": "https://kubernetes.io/docs/concepts/services-networking/service/",
      "scope": "헤드리스 서비스의 clusterIP 지정과 선택자가 있을 때 DNS에서 파드 주소를 돌려주는 방식",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서비스 이름을 조회하니 클러스터 IP 한 개 대신 파드 주소 여러 개가 나옵니다. 설정에서 무엇을 확인할까요?",
    "answer": "clusterIP가 None인지와 어떤 파드를 선택하는지 확인합니다. 헤드리스 서비스라면 여러 실제 주소가 반환될 수 있습니다."
  }
}
---

통계 저장소는 서버마다 보유한 자료 구간이 다릅니다. 클라이언트가 각 서버와 별도로 연결해 어떤 구간을 담당하는지 물어봐야 합니다. 항상 대표 주소 하나로 요청을 보내면 원하는 서버를 직접 고르기 어렵습니다.

서비스의 clusterIP를 문자열 None으로 지정하고 파드를 선택하는 조건을 둡니다. 클러스터 DNS가 서비스 이름에 대해 대상 파드들의 주소를 알려 주면 클라이언트가 각 주소에 직접 연결할 수 있습니다.

대표 IP를 통한 서비스의 연결 분산은 제공되지 않습니다. 파드가 교체돼 주소가 달라졌을 때 클라이언트가 이름을 다시 조회하는지 확인해야 합니다. 모든 응용 프로그램이 여러 주소를 적절히 순회한다고 가정하기 어렵습니다.
