---
{
  "id": "second-normal-form",
  "name": "제2정규형과 부분 종속",
  "aliases": [
    "2NF",
    "Second Normal Form",
    "제2 정규형",
    "제이정규형"
  ],
  "tags": [
    "복합 키",
    "부분 함수 종속",
    "완전 함수 종속"
  ],
  "domains": [
    "database"
  ],
  "definition": "제2정규형은 제1정규형인 표에서 어느 후보 키에도 속하지 않는 열이 후보 키의 일부만으로 결정되는 일이 없는 형태입니다.",
  "summary": "등록 표에서 수업 제목은 수업 번호만 알면 정해지지만 출석 횟수는 수업과 회원을 함께 알아야 합니다. 제목을 수업 표로 옮기면 제목을 바꿀 때 한 행만 고치면 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "first-normal-form"
    },
    {
      "type": "prerequisite",
      "id": "functional-dependency"
    },
    {
      "type": "related",
      "id": "foreign-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "BCcampus · Database Design 2e, 12 Normalization",
      "url": "https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/",
      "checked": "2026-12-12",
      "scope": "Second Normal Form의 복합 키 사례와 갱신 이상"
    },
    {
      "title": "Database System Concepts 5e · Chapter 7 Practice Exercises",
      "url": "https://codex.cs.yale.edu/avi/db-book/Previous-editions/db5/practice-exer-dir/7-web.pdf#page=6",
      "scope": "연습 문제 7.14~7.15의 후보 키와 비주요 속성을 기준으로 한 제2·제3정규형 조건",
      "checked": "2026-12-12"
    },
    {
      "title": "BCcampus · Database Design 2e, 8 The Entity Relationship Data Model",
      "url": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
      "scope": "Candidate key의 유일성과 최소성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "등록 표의 유일한 후보 키는 (수업 번호, 회원 번호)입니다. 제목은 수업 번호만으로 정해지고 출석 횟수는 두 번호가 모두 필요합니다. 어느 열을 어디로 옮길까요? 등록 표에는 무엇을 남길까요?",
    "answer": "수업 번호 → 제목이라는 부분 종속이 있으므로 수업 표에 수업 번호와 제목을 둡니다. 등록 표에는 두 번호와 두 번호에 함께 의존하는 출석 횟수를 남깁니다."
  }
}
---

한 행이 수업 한 개에 대한 회원 한 명의 등록을 나타냅니다. 같은 수업에 여러 회원이 있고 한 회원이 여러 수업에 참여합니다. 중복 등록은 허용하지 않습니다. 서로 다른 수업도 제목이 같을 수 있고 출석 횟수 역시 중복될 수 있습니다.

행을 구별하는 최소한의 열 조합을 후보 키라고 합니다. 이 표의 유일한 후보 키는 수업 번호와 회원 번호의 쌍입니다. 한쪽만 남기면 어떤 등록인지 알 수 없습니다.

수업 A에 30명이 등록하면 제목도 30번 반복됩니다. 제목은 수업 번호만으로 결정됩니다. 후보 키의 일부만으로 제목을 알 수 있는 이런 관계를 부분 함수 종속이라고 합니다. 제목을 29곳에서만 고치면 서로 다른 제목이 남습니다.

수업 표에 A와 제목을 한 번 기록하고 등록 표에는 수업 번호를 남겨 두 표를 연결합니다. 같은 A에서도 7번은 세 번, 8번은 한 번 출석할 수 있으므로 출석 횟수는 등록 표에서 관리합니다.
