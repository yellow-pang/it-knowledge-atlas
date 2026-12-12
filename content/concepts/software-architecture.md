---
{
  "id": "software-architecture",
  "name": "소프트웨어 아키텍처",
  "aliases": [
    "Software Architecture",
    "소프트웨어 구조"
  ],
  "tags": [
    "구성 요소",
    "설계 결정",
    "시스템 구조"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "소프트웨어 아키텍처는 시스템을 이루는 주요 요소와 각 요소의 책임, 서로 협력하거나 의존하는 관계로 드러나는 구조입니다.",
  "summary": "같은 검색 화면도 자료를 어디에 두고 어떤 경로로 읽는지에 따라 통신이 끊겼을 때 할 수 있는 일이 달라집니다. 구조를 설명할 때는 구성 요소와 함께 그 선택이 사용자의 요구에 미치는 영향을 짚습니다.",
  "relations": [
    {
      "type": "related",
      "id": "client-server"
    },
    {
      "type": "related",
      "id": "software-requirement"
    },
    {
      "type": "related",
      "id": "reverse-proxy"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "SEI · Software Architecture",
      "url": "https://www.sei.cmu.edu/software-architecture/",
      "checked": "2026-12-12",
      "scope": "설계 요소와 관계를 기록해 품질 목표를 달성하는 활동, 설계와 구현 세부 사항의 구별"
    },
    {
      "title": "Microsoft Azure Architecture Center · N-tier Architecture Style",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier",
      "checked": "2026-12-12",
      "scope": "Logical layers and physical tiers, Closed와 Open에서 허용하는 호출 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 앱 모두 제목 검색 기능을 제공합니다. A는 검색할 때마다 서버에 요청하고, B는 내려받은 글의 제목을 기기에 저장해 기기에서 검색합니다. 통신이 끊기고 서버에 새 글이 올라왔다면 두 앱은 어떤 결과를 보여 줄 수 있을까요?",
    "answer": "A는 서버 응답을 받을 수 없어 이번 검색을 마치지 못합니다. B는 이미 내려받은 글을 찾을 수 있지만 새 글은 동기화하기 전까지 찾지 못합니다. 자료의 위치와 검색을 수행하는 곳이 달라 생긴 차이입니다."
  }
}
---

학습 앱의 제목 검색을 설계합니다. 화면은 검색어를 입력받고 검색기는 일치하는 글을 고르며 저장소는 그때 필요한 제목을 제공합니다. 이 세 역할을 어디에 두고 어떻게 연결할까요?

첫 설계에서는 화면만 휴대전화에 둡니다. 검색기를 부를 때마다 요청이 서버로 가고, 서버의 검색기가 저장소에서 제목을 찾은 뒤 결과를 돌려줍니다. 화면에서 서버까지의 통신이 끊기면 검색을 끝내기 어렵습니다.

다른 설계에서는 검색기와 내려받은 글의 제목 목록을 휴대전화에 둡니다. 기내에서도 저장한 글을 찾을 수 있습니다. 다만 서버에서 바뀐 제목을 언제 가져오고 기존 목록을 어떻게 바꿀지 정해야 합니다.

두 설계 모두 입력란의 색을 바꿀 수 있습니다. 반면 연결이 없어도 검색할 수 있게 바꾸려면 자료의 위치와 여러 요소의 협력 방식부터 살펴야 합니다. 구조도를 그릴 때 화살표마다 필요한 정보와 실패했을 때의 동작을 적어 보면 이런 차이가 보입니다.
