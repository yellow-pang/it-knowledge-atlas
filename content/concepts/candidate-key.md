---
{
  "id": "candidate-key",
  "name": "후보 키의 유일성과 최소성",
  "aliases": [
    "Candidate key",
    "후보키",
    "최소 슈퍼 키"
  ],
  "tags": [
    "식별자",
    "슈퍼 키",
    "대체 키",
    "정보처리기사 학습",
    "SQLD 학습"
  ],
  "domains": [
    "database"
  ],
  "definition": "후보 키는 모든 행을 유일하게 구별하며 구성 열을 하나라도 빼면 그 보장이 사라지는 열의 집합입니다.",
  "summary": "카드 번호 하나로 사람을 구별할 수 있다면 이름을 더한 조합에도 중복은 없습니다. 하지만 이름 없이도 같은 역할을 하므로 두 열의 조합은 최소성을 만족하지 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "primary-key"
    },
    {
      "type": "prerequisite",
      "id": "entity-attribute"
    },
    {
      "type": "related",
      "id": "second-normal-form"
    },
    {
      "type": "related",
      "id": "functional-dependency"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "BCcampus · Database Design, 2nd Edition, Chapter 8",
      "url": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
      "checked": "2026-12-12",
      "scope": "Candidate key, Primary key, Alternate key에서 유일성·최소성, 기본 키 선택과 남은 후보 키의 의미"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 예시, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "송장 번호는 각 택배사 안에서 중복되지 않지만 다른 회사에서는 같은 번호를 쓸 수 있습니다. 한 회사가 여러 건을 처리하며 모든 배송에는 전역 고유 배송 ID도 있습니다. 세 값 모두 필수라면 후보 키 두 개는 무엇이고, 왜 열 수가 서로 달라도 될까요?",
    "answer": "배송 ID 하나와 택배사·송장 번호의 조합입니다. 조합에서 회사를 빼면 번호가 겹칠 수 있고 번호를 빼면 한 회사의 배송들을 구별하지 못합니다. 각 조합 안에서 불필요한 열이 없어야 합니다."
  },
  "comparisonTable": {
    "caption": "학원 회원의 식별 기준",
    "columns": [
      "구성 열",
      "유일성",
      "후보 키 여부"
    ],
    "rows": [
      [
        "회원 번호",
        "보장 안 됨",
        "불가"
      ],
      [
        "지점과 회원 번호",
        "보장",
        "가능"
      ],
      [
        "카드 번호",
        "보장",
        "가능"
      ],
      [
        "카드 번호와 지점",
        "보장",
        "지점이 불필요"
      ]
    ]
  }
}
---

지점마다 회원 번호를 1번부터 발급하는 학원이 있습니다. 회원은 한 지점에만 등록하고 지점 안에서 번호가 겹치지 않습니다. 모든 회원에게는 학원 전체에서 고유한 카드 번호도 하나씩 발급합니다. 세 항목은 모두 필수입니다.

동부 7번과 서부 7번은 회원 번호만 보면 구별되지 않습니다. 지점만 알아도 동부 7번과 동부 8번을 구별할 수 없습니다. 두 열을 묶어야 한 사람을 가리킵니다.

카드 번호는 하나만으로도 회원을 구별합니다. 이 열을 지점과 묶어도 고유하지만 지점을 빼도 되므로 그 조합은 후보 키가 될 수 없습니다.

후보 키가 두 개 나왔습니다. 카드 번호를 기본 키로 골랐다면 지점과 회원 번호의 조합은 대체 키로 남습니다. 현재 자료에 우연히 동명이인이 없더라도 이름의 중복을 허용하는 학원에서 이름은 후보 키가 될 수 없습니다.
