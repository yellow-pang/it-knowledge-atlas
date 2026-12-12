---
{
  "id": "coupling-and-cohesion",
  "name": "결합도와 응집도",
  "aliases": [
    "Coupling and Cohesion",
    "결합도",
    "응집도",
    "낮은 결합도",
    "높은 응집도"
  ],
  "tags": [
    "모듈 설계",
    "변경 영향",
    "기능적 응집"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "결합도는 서로 다른 모듈이 얼마나 의존하는지, 응집도는 한 모듈 안의 일들이 얼마나 한 목적에 모여 있는지를 나타냅니다.",
  "summary": "한 부분을 고칠 때 다른 부분까지 함께 바꿔야 한다면 두 부분 사이를 살펴봅니다. 서로 다른 이유로 한 부분을 자주 고친다면 그 안에 어떤 일들이 모였는지 살펴봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "information-hiding"
    },
    {
      "type": "related",
      "id": "software-architecture"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Microsoft Learn · Architectural principles",
      "url": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles",
      "checked": "2026-12-12",
      "scope": "Encapsulation의 외부 계약과 내부 상태, DRY에서 우연히 일치하는 값들을 묶을 때 생기는 결합"
    },
    {
      "title": "Microsoft Azure Architecture Center · Domain analysis",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis",
      "checked": "2026-12-12",
      "scope": "서비스를 함께 바꿔야 하는 의존 관계와 하나의 분명한 목적을 기준으로 본 느슨한 결합·기능적 응집"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "계산 모듈이 날짜 계산과 표지 색 선택을 함께 맡고, 두 화면은 그 모듈의 내부 간격표 순서를 알아야 합니다. 응집도와 결합도 관점에서 각각 어떤 점을 고칠 수 있을까요?",
    "answer": "표지 색 선택을 화면 쪽으로 옮겨 계산 모듈을 날짜 계산에 집중시키면 응집도를 높일 수 있습니다. 두 화면이 평가와 학습일로 날짜를 요청하도록 바꾸면 내부 표의 순서에 대한 의존이 사라져 결합도를 낮출 수 있습니다."
  },
  "comparisonTable": {
    "caption": "변경이 잦을 때 확인할 곳",
    "columns": [
      "질문",
      "응집도",
      "결합도"
    ],
    "rows": [
      [
        "어디를 보는가",
        "한 모듈 내부",
        "모듈 사이"
      ],
      [
        "무엇을 묻는가",
        "목적이 같은가",
        "함께 고쳐야 하는가"
      ],
      [
        "개선 예",
        "색 선택 분리",
        "간격표 순서 감추기"
      ]
    ]
  }
}
---

모듈은 책임을 나눠 맡는 코드 묶음입니다. 복습일을 계산하는 모듈 안에 책 표지의 색을 고르는 기능까지 있다고 합시다. 간격 정책이 바뀔 때도, 화면 색이 바뀔 때도 이 모듈을 찾아옵니다.

두 일은 함께 달성하려는 목적이 약합니다. 표지 색 처리를 옮기고 복습 간격 선택, 날짜 계산, 달을 넘기는 처리를 한데 두면 모듈 내부의 일들이 같은 목적에 모입니다. 응집도가 높아지는 방향입니다.

모듈 내부를 다듬어도 다른 화면이 간격표의 칸 번호를 직접 읽는다면 표가 바뀔 때 함께 고쳐야 합니다. 일하는 목적은 잘 모였어도 모듈 사이의 결합도가 높을 수 있습니다.

화면이 필요한 날짜만 요청하도록 바꾸면 표를 바꿀 때 함께 고칠 곳이 줄어듭니다. 여전히 화면은 날짜 계산 결과에 의존합니다. 목표는 필요한 협력은 유지하면서, 서로의 내부 사정 때문에 따라오는 수정을 줄이는 것입니다.
