---
{
  "id": "kubernetes-service",
  "name": "Kubernetes Service로 파드 연결하기",
  "aliases": [
    "Kubernetes Service",
    "쿠버네티스 서비스",
    "K8s Service",
    "ClusterIP"
  ],
  "tags": [
    "selector",
    "port",
    "targetPort",
    "EndpointSlice",
    "레이블"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "쿠버네티스의 Service는 파드가 교체되어 주소가 바뀌어도 다른 앱이 일정한 접속 지점을 통해 대상에 접근하도록 해 주는 자원입니다.",
  "summary": "호출하는 앱은 서비스의 주소와 포트를 사용합니다. 서비스가 고른 파드가 실제로 받는 포트는 다를 수 있습니다. 연결이 안 되면 어떤 파드를 골랐는지와 그 파드가 어느 포트에서 듣는지 나누어 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "health-probes"
    },
    {
      "type": "prerequisite",
      "id": "port-number"
    },
    {
      "type": "related",
      "id": "load-balancing"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Service",
      "url": "https://kubernetes.io/docs/concepts/services-networking/service/",
      "checked": "2026-12-12",
      "scope": "Defining a Service의 레이블 선택자, EndpointSlice 갱신 및 port와 targetPort의 대응 관계"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "ClusterIP 서비스의 선택자는 app=search, port는 80, targetPort는 8080입니다. 같은 네임스페이스에서 준비된 두 파드 A와 B는 각각 app=search와 app=web 레이블을 갖고 둘 다 8080에서 요청을 받습니다. 호출 앱이 쓰는 서비스 포트와 실제로 요청을 받을 파드 및 포트는 무엇인가요?",
    "answer": "호출 앱은 서비스의 80번 포트로 접속합니다. 선택자에 맞는 파드는 A뿐이므로 A의 8080번 포트로 전달됩니다. B는 포트가 같아도 선택되지 않습니다."
  }
}
---

검색 앱을 담은 파드가 새로 만들어지면서 클러스터 내부 IP 주소가 달라졌습니다. 같은 클러스터 안의 웹 서버가 예전 파드의 주소를 직접 저장해 두었다면 검색 요청을 어디로 보낼지 다시 알아내야 합니다.

쿠버네티스 클러스터 내부에서 사용할 ClusterIP 유형의 Service를 만듭니다. 웹 서버에는 서비스의 주소를 알려 줍니다. 서비스가 유지되는 동안 뒤에서 파드를 교체하더라도 웹 서버는 이 주소를 계속 쓸 수 있습니다.

파드에는 용도를 구분하는 표지인 레이블을 붙입니다. 서비스에 app=search라는 선택자를 정하면 같은 네임스페이스에서 이 표지가 붙은 파드를 찾습니다. 쿠버네티스는 뒤에서 연결에 쓸 주소 목록인 EndpointSlice를 갱신합니다.

서비스의 port를 80, targetPort를 8080으로 정합시다. 웹 서버는 서비스의 80번 포트에 요청합니다. 이 요청은 선택된 준비 상태의 검색 파드 중 하나에서 8080번 포트로 전달됩니다.

파드가 8080에서 잘 작동하더라도 표지가 app=web이면 이 서비스가 고르지 않습니다. 반대로 표지가 맞아도 실제 앱이 9000에서만 듣는다면 8080으로 보낸 요청을 받을 수 없습니다.
