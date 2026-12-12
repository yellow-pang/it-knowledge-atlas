---
{
  "id": "uml-deployment",
  "name": "배치 다이어그램",
  "aliases": [
    "Deployment Diagram"
  ],
  "tags": [
    "UML"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "배치 다이어그램은 실행 환경을 노드로 나타내고 소프트웨어 산출물이 어디에 배치되며 노드가 어떻게 연결되는지 보여 주는 UML 구조도입니다.",
  "summary": "논리적으로 다른 기능도 같은 장비에서 실행될 수 있습니다. 실행 위치를 살펴야 함께 중단될 수 있는 대상을 찾을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "uml-component"
    },
    {
      "type": "related",
      "id": "software-architecture"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Deployment Diagram syntax and features",
      "url": "https://plantuml.com/deployment-diagram",
      "checked": "2026-12-12",
      "scope": "실행 환경과 배포 요소"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "웹 서버 두 대가 같은 파일 서버 한 대에만 의존합니다. 웹 서버를 늘려도 남는 위험은 무엇인가요?",
    "answer": "파일 서버가 멈추면 두 웹 서버 모두 필요한 파일을 읽지 못할 수 있습니다. 공유하는 실행 환경과 통신 경로를 함께 봅니다."
  },
  "comparisonTable": {
    "caption": "설계 질문과 UML 표현",
    "columns": [
      "검토할 질문",
      "다이어그램"
    ],
    "rows": [
      [
        "어떤 유형과 관계가 있는가",
        "클래스"
      ],
      [
        "어떤 순서로 요청하는가",
        "순차"
      ],
      [
        "어느 규약에 의존하는가",
        "컴포넌트"
      ],
      [
        "어디에서 실행하는가",
        "배치"
      ]
    ]
  }
}
---

보고서 조회와 야간 집계는 코드에서 서로 다른 모듈입니다. 낮에는 조회가 빠른데 밤마다 집계를 시작하면 응답이 늦어집니다. 모듈의 관계만으로는 원인을 좁히기 어렵습니다.

배치도에 응용 서버와 데이터베이스 서버를 그립니다. 조회용 프로그램과 집계 실행 파일을 같은 응용 서버 안에 넣고 두 프로그램이 이용하는 데이터베이스 연결도 표시합니다.

두 프로그램은 응용 서버의 CPU와 메모리를 두고 경쟁할 수 있습니다. 하나를 별도 노드로 옮겨도 데이터베이스는 여전히 공유합니다. 그림에서 찾은 후보를 실제 자원 사용량과 시간대별 기록으로 확인합니다.
