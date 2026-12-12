---
{
  "id": "kubernetes-label-selector",
  "name": "Kubernetes 레이블과 선택자",
  "aliases": [
    "Label Selector",
    "라벨 셀렉터"
  ],
  "tags": [
    "키와 값",
    "집합 선택"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Kubernetes 레이블은 객체에 붙이는 키와 값의 쌍이고 선택자는 이 정보를 기준으로 대상 집합을 정하는 조건입니다.",
  "summary": "하나의 파드에 앱 이름과 환경, 버전 같은 여러 속성을 붙일 수 있습니다. 어떤 속성을 조건으로 사용할지에 따라 같은 객체들도 다르게 묶입니다.",
  "relations": [
    {
      "id": "kubernetes-namespace",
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
      "title": "Kubernetes · Labels and Selectors",
      "url": "https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
      "scope": "레이블의 비유일성, 일치 및 집합 기반 선택자의 결합 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 앱에서 빨강 버전과 파랑 버전을 모두 찾고 싶습니다. 버전이 빨강이고 동시에 파랑이라는 두 조건을 쓰면 될까요?",
    "answer": "한 키는 두 값을 동시에 갖지 못합니다. 집합 조건이 가능한 곳에서는 두 값을 후보로 두거나 두 버전에 공통인 다른 레이블을 선택합니다."
  }
}
---

파드 세 개의 앱과 버전이 각각 cart와 v1, cart와 v2, search와 v2입니다. 앱이 cart인 파드를 고르면 첫째와 둘째가 남습니다. 여기에 버전이 v2라는 조건도 붙이면 둘째만 남습니다.

일반적인 레이블 선택자에서 여러 조건은 모두 충족해야 합니다. 집합 기반 조건을 지원하는 곳에서는 한 키의 값이 지정한 여러 후보 중 하나인지도 표현할 수 있습니다. 어떤 연산을 지원하는지는 리소스 종류마다 다릅니다.

서비스가 버전까지 조건으로 고정한 채 새 파드의 버전만 올리면 새 파드가 정상이어도 트래픽 대상으로 뽑히지 않을 수 있습니다. 교체 중에도 유지할 속성과 배포를 구분하는 속성을 나눠 어떤 조건을 쓸지 정합니다.
