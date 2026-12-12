---
{
  "id": "conditional-branch",
  "name": "조건 분기와 실행 순서",
  "aliases": [
    "조건문",
    "if문",
    "if elif else",
    "Conditional Branch"
  ],
  "tags": [
    "Python",
    "분기문",
    "조건식",
    "경곗값",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "조건 분기는 조건의 참과 거짓에 따라 프로그램이 실행할 문장들을 선택하는 제어 구조입니다.",
  "summary": "파이썬에서 if 뒤에 elif를 이어 쓰면 처음 참인 갈래 하나를 선택합니다. 독립된 if를 두 번 쓰면 첫 번째 조건을 만족해도 다음 조건을 다시 검사합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "short-circuit-evaluation"
    },
    {
      "type": "related",
      "id": "boundary-value-analysis"
    },
    {
      "type": "related",
      "id": "cyclomatic-complexity"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · 8.1 The if statement",
      "url": "https://docs.python.org/3/reference/compound_stmts.html",
      "checked": "2026-12-12",
      "scope": "조건을 차례로 확인한 뒤 처음 참이 된 한 갈래만 실행하는 규칙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명·예시·회상 문답을 작성하고 공식 문서와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "합계가 120점입니다. 처음에 등급을 C로 두고 100점 이상이면 A, 이어 80점 이상이면 B로 바꿉니다. 파이썬의 두 번째 조건을 elif로 쓸 때와 독립된 if로 쓸 때 최종 등급은 각각 무엇인가요?",
    "answer": "elif로 연결하면 첫 조건에서 A가 되고 나머지는 건너뜁니다. 독립된 if로 쓰면 두 번째 조건도 참이라 A를 B로 덮어씁니다."
  },
  "comparisonTable": {
    "caption": "높은 금액부터 검사하는 경우",
    "columns": [
      "주문액",
      "선택한 갈래",
      "배송비"
    ],
    "rows": [
      [
        "50,000원",
        "if",
        "0원"
      ],
      [
        "49,999원",
        "elif",
        "1,000원"
      ],
      [
        "30,000원",
        "elif",
        "1,000원"
      ],
      [
        "29,999원",
        "else",
        "3,000원"
      ]
    ]
  }
}
---

상품 주문액에 따라 배송비를 정합니다. 5만 원 이상이면 무료이고 3만 원 이상 5만 원 미만이면 1천 원, 그보다 적으면 3천 원입니다. 주문액은 정수 원 단위로 받습니다.

파이썬에서 if 뒤에 amount >= 50000이라는 조건식을 씁니다. 조건이 참이면 배송비를 0원으로 정합니다. 거짓일 때만 elif 뒤의 조건식 amount >= 30000을 확인합니다. 이 갈래에 도달한 주문은 이미 5만 원보다 적으므로 상한을 다시 쓸 필요가 없습니다.

두 조건이 모두 거짓일 때는 else에서 3천 원을 정합니다. 5만 원짜리 주문은 첫 갈래로, 49,999원짜리 주문은 둘째 갈래로 갑니다.

만약 3만 원 이상인지부터 검사해 1천 원을 정하면 5만 원짜리 주문도 거기서 멈춥니다. 조건이 겹치면 기준 금액 바로 아래와 기준 금액에서 각각 어느 문장을 실행하는지 적어 보세요.
