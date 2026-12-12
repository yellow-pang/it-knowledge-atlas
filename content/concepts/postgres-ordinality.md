---
{
  "id": "postgres-ordinality",
  "name": "함수 결과에 순번을 붙이는 WITH ORDINALITY",
  "aliases": [
    "WITH ORDINALITY"
  ],
  "tags": [
    "unnest",
    "위치 복원"
  ],
  "domains": [
    "database"
  ],
  "definition": "WITH ORDINALITY는 여러 행을 돌려주는 함수의 결과에 반환 순서를 나타내는 1부터 시작하는 순번 열을 붙입니다.",
  "summary": "검색어를 배열에서 행으로 풀고 목록을 정렬한 뒤에도 원래 어느 자리에 있었는지 알고 싶다면 풀어내는 순간에 순번을 남깁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "postgres-array"
    },
    {
      "type": "related",
      "id": "sql-window-ranking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-srf.html",
      "title": "PostgreSQL 18 · Set Returning Functions",
      "scope": "집합 반환 함수의 결과에 1부터 시작하는 정수 순번 열 추가",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "역 이름 배열을 행으로 푼 뒤 폐쇄된 둘째 역만 뺐습니다. 원래 셋째 역에 붙은 순번과 남은 역을 다시 앞에서부터 센 번호는 각각 얼마인가요?",
    "answer": "원래 붙인 순번은 3이고 남은 역 안에서는 2입니다. 전자는 원래 경로상의 위치를 나타냅니다."
  }
}
---

추천 목록에 책 번호 42, 11, 42가 순서대로 있습니다. 첫 위치와 마지막 위치에 같은 책이 나온 원인을 조사하려 합니다. 번호만 꺼내면 두 번 나온 42를 구별하기 어렵습니다.

FROM unnest(ARRAY[42,11,42]) WITH ORDINALITY AS r(book, pos)를 사용합니다. 각 행에 붙는 pos는 1, 2, 3입니다. 책 번호 42만 남긴 뒤에도 원래의 위치인 1과 3을 알 수 있습니다.

그 후 책 표와 조인해 제목을 붙입니다. 최종 화면도 추천 순서를 따라야 한다면 바깥쪽 조회에 ORDER BY pos를 넣습니다. 위치 정보를 보관한 일과 결과를 그 순서로 보여 주는 일은 구별합니다.

처음부터 중복을 제거하면 마지막 42가 어느 위치에 있었는지 확인할 근거가 사라집니다.
