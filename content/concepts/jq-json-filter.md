---
{
  "id": "jq-json-filter",
  "name": "jq로 JSON 필터링",
  "aliases": [
    "jq",
    "JSON 필터",
    "제이큐"
  ],
  "tags": [
    "배열 순회",
    "select",
    "파이프",
    "구조화 데이터"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "jq는 JSON의 배열과 객체를 읽고 조건에 맞는 값을 고르거나 다른 구조로 만드는 명령줄 도구입니다.",
  "summary": "자료 목록에서 검토가 끝난 글의 이름만 고르려면 배열을 항목별로 풀고, 상태가 맞는 항목을 거른 뒤 이름을 꺼냅니다. 결과를 다시 배열로 모을지도 따로 정할 수 있습니다.",
  "relations": [
    {
      "type": "related",
      "id": "array"
    },
    {
      "type": "related",
      "id": "sql-select"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "jq 1.8 Manual",
      "url": "https://jqlang.org/manual/",
      "checked": "2026-12-12",
      "scope": "배열 반복자 .[], 파이프, select 조건과 대괄호로 출력 수집"
    },
    {
      "title": "jqlang/jq · README",
      "url": "https://github.com/jqlang/jq",
      "checked": "2026-12-12",
      "scope": "명령줄 JSON 처리 도구의 용도"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "최상위 배열에 name이 A, B, C인 객체가 차례로 있고 ready 값은 각각 true, false, true입니다. jq 필터 [.[] | select(.ready == true) | .name]의 결과와 바깥 대괄호를 뺐을 때의 차이를 말해 보세요.",
    "answer": "대괄호가 있으면 [\"A\",\"C\"]라는 배열 하나가 나옵니다. 대괄호를 빼면 \"A\"와 \"C\"가 서로 다른 JSON 값으로 차례로 나옵니다. 조건을 만족하는 원소가 없으면 각각 빈 배열과 출력 없음으로 달라집니다."
  }
}
---

articles.json에 글 객체를 담은 배열이 하나 있습니다. 각 객체에는 이름인 name과 검토 여부인 ready가 있습니다. 첫 글은 ‘정렬’이고 ready가 true이며 둘째 글 ‘트리’는 false입니다.

터미널에서 jq '.[] | select(.ready == true) | .name' articles.json을 실행합니다. 첫 단계인 .[]는 배열 원소를 하나씩 내보냅니다. 파이프 기호 뒤의 필터는 앞 단계가 보낸 값을 하나씩 받습니다.

select는 조건을 만족한 객체를 그대로 통과시킵니다. 마지막 .name은 그 객체에서 이름만 꺼냅니다. 예시에서는 JSON 문자열 "정렬" 하나가 나옵니다. 이름부터 꺼내면 검토 여부를 담고 있던 객체에서 벗어나게 됩니다.

필터 전체를 [.[] | select(.ready == true) | .name]처럼 대괄호로 묶으면 결과가 배열 하나로 모입니다. 조건을 만족한 글이 없을 때도 빈 배열이 필요하다면 이 차이가 중요합니다.
