---
{
  "id": "duplicate-detection",
  "name": "중복 후보 행 표시하기",
  "aliases": [
    "DataFrame.duplicated",
    "중복 검사"
  ],
  "tags": [
    "pandas",
    "데이터 품질"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "중복 검사는 기준으로 고른 열들의 값이 같은 행들을 찾아 행마다 해당 여부를 표시하는 과정입니다.",
  "summary": "완전히 같은 행을 찾을 때와 같은 주문이 여러 번 들어왔는지 볼 때 비교할 열이 다릅니다. 먼저 중복 후보를 표시해 차이가 나는 열을 조사합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "candidate-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.duplicated.html",
      "title": "pandas · DataFrame.duplicated",
      "scope": "duplicated의 subset과 keep=False를 사용한 전체 중복 후보 표시",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 환자가 같은 날 여러 번 측정할 수 있습니다. 환자 번호와 날짜가 반복되는 모든 행을 지워도 될까요?",
    "answer": "실제로 따로 측정한 값이 사라질 수 있습니다. 측정 회차나 장비가 부여한 기록 번호까지 살펴 같은 사건이 반복 수집됐는지 확인합니다."
  }
}
---

배달 요청이 같은 주문 번호로 두 번 들어왔습니다. 한 행에는 도착 시각이 9시이고 다른 행에는 9시 2분입니다. 전체 열을 비교하면 도착 시각이 달라 서로 다른 기록으로 보입니다.

pandas에서 duplicated에 subset=['order']를 넘기면 주문 번호만으로 비교합니다. 기본 설정은 각 번호가 처음 나온 행을 남기고 그 뒤에 나온 행을 중복으로 표시합니다.

keep=False로 바꾸면 첫 행까지 포함해 두 건 모두 표시됩니다. 두 요청의 본문과 상태를 나란히 보고 단순 재전송인지 수정 요청인지 판별할 수 있습니다.

한 주문에 여러 상품이 속하는 표에서는 주문 번호가 반복되는 것이 정상입니다. 한 행이 상품 한 줄이라면 주문 안에서 줄을 구별하는 번호도 함께 비교해야 합니다.
