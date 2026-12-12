---
{
  "id": "third-normal-form",
  "name": "제3정규형과 이행 종속",
  "aliases": [
    "3NF",
    "Third Normal Form",
    "제3 정규형",
    "제삼정규형"
  ],
  "tags": [
    "이행적 함수 종속",
    "슈퍼 키",
    "갱신 이상"
  ],
  "domains": [
    "database"
  ],
  "definition": "제3정규형은 제2정규형인 표에서 어떤 후보 키에도 속하지 않는 열을 다른 열들로 결정할 수 있다면 그 열들로 행도 구별할 수 있는 형태입니다.",
  "summary": "회원 번호로 지점 번호를 알고, 지점 번호로 지점 이름을 알 수 있습니다. 여러 회원이 같은 지점을 쓰면 지점 이름이 반복되므로 지점 표를 따로 관리합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "second-normal-form"
    },
    {
      "type": "related",
      "id": "sql-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "BCcampus · Database Design 2e, 12 Normalization",
      "url": "https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/",
      "checked": "2026-12-12",
      "scope": "Third Normal Form의 이행 종속 분리 예시"
    },
    {
      "title": "Database System Concepts 5e · Chapter 7 Practice Exercises",
      "url": "https://codex.cs.yale.edu/avi/db-book/Previous-editions/db5/practice-exer-dir/7-web.pdf#page=6",
      "scope": "연습 문제 7.14~7.15의 후보 키와 비주요 속성을 기준으로 한 제2·제3정규형 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "회원의 유일한 후보 키는 회원 번호입니다. 한 회원의 소속 지점은 하나이고 지점 번호마다 지점 이름이 하나 정해집니다. 여러 회원이 같은 지점에 속할 수 있다면 제3정규형을 어기는 관계는 무엇이며 어떻게 분리할까요?",
    "answer": "지점 번호는 회원 한 명을 구별하지 못하면서 지점 이름을 결정합니다. 회원 표에 회원 번호와 지점 번호를, 지점 표에 지점 번호와 지점 이름을 두고 지점 번호로 연결합니다."
  },
  "comparisonTable": {
    "caption": "후보 키가 하나일 때 살펴볼 결정 관계",
    "columns": [
      "검사",
      "문제가 되는 결정자",
      "예시"
    ],
    "rows": [
      [
        "제2정규형",
        "복합 후보 키의 일부",
        "수업 번호 → 수업 제목"
      ],
      [
        "제3정규형",
        "행을 구별하지 못하는 다른 열",
        "지점 번호 → 지점 이름"
      ]
    ]
  }
}
---

회원 표에 회원 번호, 지점 번호, 지점 이름이 있습니다. 한 회원은 한 지점에 속하고 유일한 후보 키는 회원 번호입니다. 지점 3에 속한 회원은 모두 지점 이름 칸에 ‘숲길’을 적습니다.

회원 번호 → 지점 번호, 지점 번호 → 지점 이름이 차례로 성립합니다. 중간 열을 거쳐 회원 번호가 지점 이름을 결정하는 관계를 이행 종속이라고 합니다.

한 행을 구별할 수 있는 열의 조합을 슈퍼 키라고 합니다. 지점 번호만으로는 회원을 구별할 수 없어 슈퍼 키가 아닙니다. 그런데 그 번호가 후보 키에 속하지 않는 지점 이름을 결정하므로 이 표는 제3정규형을 어깁니다.

지점 표의 3번 행에만 ‘숲길’을 적고 회원 표에는 지점 번호를 둡니다. 지점 이름을 바꿔도 회원 표를 고칠 필요가 없습니다. 회원별로 현재 소속 지점 이름을 보려면 두 표를 지점 번호로 조인합니다.
