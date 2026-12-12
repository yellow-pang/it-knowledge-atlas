---
{
  "id": "kubernetes-namespace",
  "name": "Kubernetes 네임스페이스",
  "aliases": [
    "Namespace",
    "쿠버네티스 이름 공간"
  ],
  "tags": [
    "이름 범위",
    "클러스터"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Kubernetes 네임스페이스는 클러스터 안에서 일부 리소스의 이름과 관리 범위를 구분하는 단위입니다.",
  "summary": "개발과 시험 환경에 같은 이름의 서비스를 둘 수 있습니다. 어느 객체를 가리키는지 정하려면 리소스 종류와 이름에 네임스페이스까지 함께 봅니다.",
  "relations": [
    {
      "id": "kubernetes-service",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Namespaces",
      "url": "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/",
      "scope": "네임스페이스별 리소스 이름 범위, 클러스터 수준 객체와 서비스 DNS 이름",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서비스 목록에서 billing이 보이지 않지만 다른 팀에는 보입니다. 삭제 여부를 확인하기 전에 어떤 범위를 맞춰야 할까요?",
    "answer": "같은 클러스터와 같은 네임스페이스의 서비스 목록을 보는지 확인합니다. 목록을 읽을 권한도 다를 수 있습니다."
  }
}
---

한 클러스터에 개발팀과 품질팀이 각각 주문 서비스를 배포합니다. 개발팀은 dev, 품질팀은 test라는 네임스페이스를 사용합니다. 두 팀 모두 서비스에 orders라는 이름을 붙여도 서로 다른 객체가 만들어집니다.

기본적인 클러스터 DNS 설정에서 파드가 orders라고 짧게 문의하면 자기 네임스페이스의 서비스를 먼저 찾습니다. 개발 환경에서 시험 서비스를 명시하려면 orders.test처럼 네임스페이스를 포함한 이름을 사용할 수 있습니다.

노드처럼 클러스터 전체에 속하는 리소스는 이러한 이름 공간으로 나뉘지 않습니다. 또 서로 다른 네임스페이스를 쓴다는 사실만으로 네트워크 통신이 차단되지는 않습니다. 이름 충돌을 피하려는지, 접근을 제한하려는지 구분해 설계합니다.
