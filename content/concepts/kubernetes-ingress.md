---
{
  "id": "kubernetes-ingress",
  "name": "Kubernetes 인그레스",
  "aliases": [
    "Ingress",
    "Ingress Controller"
  ],
  "tags": [
    "호스트 규칙",
    "경로 분기"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Ingress는 클러스터 밖에서 오는 HTTP 계열 요청의 호스트와 경로를 보고 어떤 서비스로 보낼지 표현하는 Kubernetes 리소스입니다.",
  "summary": "규칙을 작성하는 단계와 실제 요청을 전달하는 단계가 구분됩니다. 적용할 인그레스 컨트롤러가 있어야 규칙이 실제 연결에 반영됩니다.",
  "relations": [
    {
      "id": "kubernetes-service",
      "type": "prerequisite"
    },
    {
      "id": "reverse-proxy",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Ingress",
      "url": "https://kubernetes.io/docs/concepts/services-networking/ingress/",
      "scope": "HTTP 및 HTTPS 요청의 호스트와 경로 규칙, 서비스 백엔드와 컨트롤러의 역할",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 호스트의 검색은 되는데 주문 경로만 실패합니다. 어떤 연결을 좁혀 볼 수 있을까요?",
    "answer": "주문 경로의 일치 방식과 지정한 서비스 이름 및 포트를 먼저 보고 그 서비스에 준비된 목적지가 있는지 추적합니다."
  }
}
---

서점 웹사이트의 한 도메인에서 /books 아래는 도서 검색 서비스로, /orders 아래는 주문 서비스로 보내려고 합니다. 서비스마다 외부 주소를 따로 안내하지 않고 한 진입점에서 경로를 나눌 수 있습니다.

Ingress에는 호스트와 경로를 비교할 조건, 일치할 때의 서비스 이름과 서비스 포트를 둡니다. 인그레스 컨트롤러는 이 선언을 읽고 실제 요청을 전달할 구성 요소에 필요한 설정을 적용합니다.

규칙 객체를 저장했다고 해서 외부 주소와 경로가 바로 생기지는 않습니다. 지정한 클래스를 담당하는 컨트롤러가 있는지와 연결할 서비스의 대상이 준비됐는지도 확인합니다. 일반 TCP 전용 프로토콜의 포트 공개는 이 HTTP 규칙과 다른 문제입니다.
