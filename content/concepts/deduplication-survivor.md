---
{
  "id": "deduplication-survivor",
  "name": "중복 묶음에서 대표 행 고르기",
  "aliases": [
    "DataFrame.drop_duplicates",
    "행 중복 제거"
  ],
  "tags": [
    "pandas",
    "정렬"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "대표 행 선택은 같은 키가 여러 번 나타날 때 업무 기준으로 순서를 정해 묶음마다 남길 기록을 고르는 작업입니다.",
  "summary": "파일의 마지막 행이 가장 최근 상태라고 단정하기 어렵습니다. 사건의 순서와 동점 해소 기준을 정한 뒤 그 순서대로 한 행을 남깁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "duplicate-detection"
    },
    {
      "type": "related",
      "id": "sql-window-ranking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.drop_duplicates.html",
      "title": "pandas · DataFrame.drop_duplicates",
      "scope": "drop_duplicates의 비교 열과 현재 순서 기준 keep 처리",
      "checked": "2026-12-12"
    },
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.sort_values.html",
      "title": "pandas · DataFrame.sort_values",
      "scope": "sort_values의 복수 정렬 키와 결측 위치",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "배송 단계별 수정 기록에서 가장 마지막에 업로드된 파일은 지난주 누락분입니다. 현재 상태를 구할 때 파일 도착 순서만 쓰면 왜 위험할까요?",
    "answer": "나중에 도착한 과거 상태가 최신 상태를 덮을 수 있습니다. 실제 상태 변경 시각이나 확정된 변경 순번을 기준으로 대표 행을 고릅니다."
  }
}
---

상품 가격 변경 내역에 3차 수정 980원, 1차 수정 900원, 2차 수정 950원이 역순과 정순이 섞인 채 도착했습니다. 파일에서 마지막 가격을 고르면 950원이 됩니다.

수정 차수가 클수록 최신이라는 규칙이라면 상품 번호와 수정 차수로 오름차순 정렬합니다. 이어서 pandas의 drop_duplicates에 subset=['product']와 keep='last'를 주면 3차의 980원이 남습니다.

같은 차수에서 가격이 다른 행이 나오면 차수만으로 어느 쪽이 유효한지 결정할 수 없습니다. 승인 순번을 추가로 사용할 수 있는지 확인하거나 충돌 건을 분리합니다.

차수가 비어 있는 행도 주의합니다. 기본 오름차순 정렬에서 결측이 뒤에 오면 차수 미상인 값을 최신으로 고를 수 있습니다.
