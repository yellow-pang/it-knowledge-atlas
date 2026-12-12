---
{
  "id": "first-normal-form",
  "name": "제1정규형과 반복 항목",
  "aliases": [
    "1NF",
    "First Normal Form",
    "제1 정규형",
    "제일정규형"
  ],
  "tags": [
    "데이터베이스 정규화",
    "원자 값",
    "반복 그룹"
  ],
  "domains": [
    "database"
  ],
  "definition": "제1정규형은 행과 열이 만나는 한 칸에 정해진 의미의 값 하나만 담고 반복되는 항목을 분리한 표의 형태입니다.",
  "summary": "한 수업에 등록한 회원 번호를 쉼표로 이어 쓰면 특정 회원의 참여를 확인할 때마다 목록을 풀어야 합니다. 수업과 회원의 한 쌍을 한 행으로 기록하면 각각을 직접 찾을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "primary-key"
    },
    {
      "type": "related",
      "id": "functional-dependency"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "BCcampus · Database Design 2e, 12 Normalization",
      "url": "https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/",
      "checked": "2026-12-12",
      "scope": "First Normal Form과 Key Terms의 반복 항목 제거와 단일 값 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "수업 A에는 7번과 17번, 수업 B에는 7번이 등록했습니다. 등록 한 건을 한 행에 담으면 어떤 세 행이 생길까요? 수업 제목에 쉼표가 있으면 제목도 나눠야 할까요?",
    "answer": "(A, 7), (A, 17), (B, 7)입니다. 제목을 하나의 값으로 다룬다면 제목 속 쉼표는 글자의 일부이므로 나눌 필요가 없습니다."
  }
}
---

수업 A의 회원 번호 칸에 ‘7,17’을 적었습니다. 수업 B에는 ‘7’을 적었습니다. 7번이 등록한 수업을 찾으려고 글자 7만 검색하면 17번만 있는 수업까지 고를 수 있습니다.

무엇을 한 값으로 다룰지 정합시다. 등록을 확인하고 취소하는 단위는 회원 한 명과 수업 하나의 조합입니다. 회원 번호 칸에는 번호 한 개가 들어가야 합니다.

등록 표의 두 열을 수업 번호와 회원 번호로 정합니다. 수업 A의 등록은 (A, 7), (A, 17) 두 행이 됩니다. 같은 수업에 중복 등록할 수 없다면 두 열을 합친 키로 각 행을 구별합니다.

문자열을 어디까지 나눌지는 쓰임새에 달렸습니다. ‘책, 도시를 걷다’라는 수업 제목을 한 제목으로 쓴다면 쉼표가 있어도 한 값입니다. 한 칸에 들어 있던 여러 등록 건과 구별하세요.
