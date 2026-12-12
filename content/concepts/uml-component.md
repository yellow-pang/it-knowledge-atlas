---
{
  "id": "uml-component",
  "name": "컴포넌트 다이어그램",
  "aliases": [
    "Component Diagram"
  ],
  "tags": [
    "UML"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "컴포넌트 다이어그램은 소프트웨어 구성 요소와 이들이 제공하거나 요구하는 인터페이스, 의존 관계를 보여 주는 UML 구조도입니다.",
  "summary": "개별 메서드의 순서보다 어떤 경계를 통해 협력하는지 파악합니다. 한 구성 요소를 교체할 때 영향을 받는 곳을 찾는 데 유용합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "software-architecture"
    },
    {
      "type": "related",
      "id": "coupling-and-cohesion"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Component Diagram syntax and features",
      "url": "https://plantuml.com/component-diagram",
      "checked": "2026-12-12",
      "scope": "구성 요소와 인터페이스"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "목록 화면이 결제 취소 기능의 변경에 영향을 받는지 알고 싶습니다. 그림에서 무엇을 따라갈까요?",
    "answer": "목록 화면이 요구하는 인터페이스와 이를 제공하는 구성 요소를 따라갑니다. 취소 기능과 규약 또는 의존 대상을 공유하는지 확인합니다."
  }
}
---

문서 관리 앱에 검색 화면과 색인 생성기, 검색 엔진이 있습니다. 화면은 검색어를 보내 결과를 받습니다. 생성기는 문서를 추가하거나 지웁니다. 같은 엔진에 연결되지만 필요한 기능은 다릅니다.

엔진이 제공하는 조회 인터페이스와 색인 갱신 인터페이스를 따로 표시합니다. 검색 화면은 조회에, 생성기는 갱신에 의존하도록 잇습니다. 그러면 어느 쪽에 어떤 규약이 필요한지 확인할 수 있습니다.

엔진을 교체할 때 두 인터페이스를 모두 제공하는지 검토합니다. 그림에 연결선이 있다고 해서 응답 시간이나 검색 순위까지 같다는 뜻은 아니므로 동작 기준은 별도로 시험합니다.
