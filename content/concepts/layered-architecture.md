---
{
  "id": "layered-architecture",
  "name": "계층형 아키텍처",
  "aliases": [
    "Layered Architecture",
    "계층 구조",
    "N-tier Architecture",
    "레이어드 아키텍처"
  ],
  "tags": [
    "표현 계층",
    "업무 계층",
    "데이터 접근 계층",
    "논리 계층"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "계층형 아키텍처는 비슷한 책임을 한 계층으로 묶고 계층 사이에 허용할 의존 방향과 호출 범위를 정하는 설계 방식입니다.",
  "summary": "화면 처리, 복습 규칙 계산, 자료 저장을 각각 맡길 수 있습니다. 논리적으로 세 부분으로 나눈 프로그램도 한 컴퓨터에서 실행할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "software-architecture"
    },
    {
      "type": "related",
      "id": "client-server"
    }
  ],
  "examAreaIds": [],
  "sources": [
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
    "question": "한 컴퓨터에서 표현 → 업무 → 데이터 접근의 세 계층을 실행합니다. 화면이 업무 계층을 건너뛰고 저장소에 바로 물어보면 폐쇄형과 개방형 중 어느 규칙에 맞을까요? 세 계층을 두면 컴퓨터도 세 대여야 할까요?",
    "answer": "아래 계층을 건너뛸 수 있는 개방형에서는 허용됩니다. 폐쇄형에서는 바로 아래의 업무 계층을 거쳐야 합니다. 논리적 책임의 수와 물리적 배치 단위의 수는 다를 수 있어 한 대에서도 세 계층을 실행할 수 있습니다."
  },
  "comparisonTable": {
    "caption": "계층별 호출 범위",
    "columns": [
      "구분",
      "표현에서 업무 호출",
      "표현에서 데이터 접근 직접 호출"
    ],
    "rows": [
      [
        "폐쇄형",
        "허용",
        "금지"
      ],
      [
        "개방형",
        "허용",
        "허용 가능"
      ]
    ]
  }
}
---

학습자가 ‘다시’를 눌렀습니다. 표현 계층은 버튼에서 선택한 값을 읽습니다. 업무 계층은 정해 둔 규칙으로 다음 날짜를 계산합니다. 데이터 접근 계층은 계산한 날짜를 저장합니다.

업무 규칙이 바뀌었을 때 화면마다 같은 계산을 찾아서 고쳐야 한다면 책임을 잘 나눴는지 의심해 볼 만합니다. 여러 화면이 한곳의 규칙을 부르면 고칠 곳을 줄일 수 있습니다.

폐쇄형에서는 바로 아래 계층만 부릅니다. 개방형에서는 더 아래의 계층을 직접 불러도 됩니다. 날짜 조회가 단순하다면 중간 전달을 줄일 수 있지만 화면이 저장 방식을 더 많이 알아야 할 수도 있습니다.

계층은 코드에서 책임을 나누는 기준입니다. 실행할 때는 세 계층을 한 컴퓨터에 함께 두거나 서로 다른 컴퓨터에 나눠 둘 수 있습니다. 컴퓨터를 나누면 호출 경로에 통신 시간이 더해질 수 있습니다.
