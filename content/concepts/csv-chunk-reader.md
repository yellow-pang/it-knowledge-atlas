---
{
  "id": "csv-chunk-reader",
  "name": "CSV를 묶음 단위로 읽기",
  "aliases": [
    "CSV Chunking",
    "chunksize"
  ],
  "tags": [
    "CSV",
    "메모리"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "묶음 읽기는 한 번에 지정한 수의 행만 표로 받아 처리하고 다음 부분으로 넘어가는 파일 입력 방식입니다.",
  "summary": "전체 표를 메모리에 두지 않고도 합계나 건수를 구할 수 있습니다. 평균처럼 각 묶음의 크기에 따라 결과가 달라지는 계산은 중간에 무엇을 남길지 정해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "csv-quoting"
    },
    {
      "type": "related",
      "id": "sql-aggregate"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.read_csv.html",
      "title": "pandas · read_csv",
      "scope": "chunksize로 생성하는 TextFileReader와 반복 읽기",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "여러 묶음에 걸쳐 같은 회원이 등장할 수 있습니다. 묶음마다 서로 다른 회원 수만 세고 더하면 월간 방문 회원 수가 될까요?",
    "answer": "한 사람이 여러 번 더해질 수 있습니다. 전체에서 중복을 식별할 수 있도록 회원 키 집합을 유지하거나 외부 저장소에서 키별로 합쳐야 합니다."
  }
}
---

수리 시간 기록이 2분, 4분, 12분 순으로 저장돼 있습니다. pandas에서 read_csv에 chunksize=2를 주고 반복하면 첫 표에는 두 건, 다음 표에는 마지막 한 건이 옵니다.

각 표의 평균은 3분과 12분입니다. 둘의 평균 7.5분은 두 번째 표의 한 건에 지나치게 큰 비중을 줍니다. 시간을 모두 더한 18분을 전체 세 건으로 나누면 올바른 평균 6분이 됩니다.

그래서 각 묶음을 처리할 때 유효한 시간의 합과 개수만 누적합니다. 시간이 비어 있는 건을 계산에서 빼기로 했다면 개수에서도 빼야 합니다.

묶음마다 계산이 끝나도 모든 표를 목록에 차곡차곡 보관하면 메모리 사용량은 다시 늘어납니다. 다음 단계에서 꼭 필요한 정보만 넘깁니다.
