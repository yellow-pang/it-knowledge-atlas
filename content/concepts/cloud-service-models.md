---
{
  "id": "cloud-service-models",
  "name": "클라우드 서비스 모델",
  "aliases": [
    "Cloud Service Models",
    "IaaS",
    "PaaS",
    "SaaS",
    "서비스형 인프라",
    "서비스형 플랫폼",
    "서비스형 소프트웨어"
  ],
  "tags": [
    "관리 범위",
    "운영체제",
    "앱 배포"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "클라우드 서비스 모델은 사용자가 기본 자원을 빌리는지, 앱을 올릴 환경을 받는지, 완성된 앱을 쓰는지에 따라 클라우드를 구분한 것입니다.",
  "summary": "같은 출석부도 가상 서버에 직접 설치할 수 있고, 관리형 환경에 코드를 배포할 수도 있고, 완성된 웹 서비스를 구독할 수도 있습니다. 누가 운영체제와 앱을 관리하는지 확인하면 세 모델을 구별할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "cloud-computing"
    },
    {
      "type": "related",
      "id": "virtual-machine"
    },
    {
      "type": "related",
      "id": "serverless-computing"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-145 · The NIST Definition of Cloud Computing",
      "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf",
      "checked": "2026-12-12",
      "scope": "2절 Service Models의 SaaS·PaaS·IaaS별 사용자 제어 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A팀은 가상 서버의 운영체제와 출석 앱을 직접 관리합니다. B팀은 제공자가 운영하는 실행 환경에 출석 앱만 배포합니다. C팀은 제공자의 출석 앱에 학급을 등록해 씁니다. 각 팀의 서비스 모델은 무엇이며, B팀과 C팀 중 누가 앱 코드를 직접 배포할까요?",
    "answer": "A팀은 IaaS, B팀은 PaaS, C팀은 SaaS를 씁니다. B팀은 자기 앱을 배포합니다. C팀은 제공자가 배포한 앱을 설정해 씁니다."
  },
  "comparisonTable": {
    "caption": "웹 출석부를 준비하는 학교의 관리 범위",
    "columns": [
      "모델",
      "제공자가 준비하는 것",
      "학교가 하는 일"
    ],
    "rows": [
      [
        "IaaS",
        "가상 서버 등 기본 자원",
        "운영체제와 앱 관리"
      ],
      [
        "PaaS",
        "앱 실행 환경",
        "앱 배포와 관리"
      ],
      [
        "SaaS",
        "완성된 출석 앱",
        "학급 설정과 사용"
      ]
    ]
  }
}
---

학교가 웹 출석부를 마련합니다. 교사는 어느 방식으로 구축하든 브라우저에서 출석을 확인합니다. 차이를 보려면 출석부를 준비한 팀이 제공자에게서 무엇을 받았는지 살펴봐야 합니다.

서비스형 인프라(IaaS)에서는 연산 능력과 저장 공간 같은 기본 자원을 받습니다. 학교 팀이 가상 서버에 운영체제를 설치하고 웹 서버와 출석 앱을 관리합니다. 물리 장비 관리는 제공자가 맡습니다.

서비스형 플랫폼(PaaS)에서는 제공자가 운영체제와 앱을 실행할 환경을 관리합니다. 학교 팀은 그 환경에서 지원하는 언어와 도구로 출석 앱을 만들어 배포합니다. 출석 집계 규칙에 오류가 있다면 학교 팀이 앱을 고칩니다.

서비스형 소프트웨어(SaaS)에서는 제공자가 운영하는 출석 앱을 씁니다. 학교가 학기나 학급을 설정할 수 있어도 앱 자체의 배포는 제공자가 맡습니다. 사용자 설정이 가능하다는 이유만으로 PaaS로 분류할 수는 없습니다.
