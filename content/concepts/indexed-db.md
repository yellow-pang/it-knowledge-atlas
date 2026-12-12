---
{
  "id": "indexed-db",
  "name": "브라우저의 구조화 데이터 저장소",
  "aliases": [
    "IndexedDB"
  ],
  "tags": [
    "브라우저 저장소"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "IndexedDB는 브라우저에서 키와 구조화된 값을 저장하고 비동기로 조회하는 데이터베이스입니다.",
  "summary": "객체 저장소에 기본 키로 레코드를 구분하고 자주 찾는 다른 기준에는 인덱스를 둡니다. 함께 끝나야 하는 변경은 한 트랜잭션에 묶습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "origin-storage"
    },
    {
      "type": "related",
      "id": "database-index"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Using IndexedDB - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB",
      "checked": "2026-12-12",
      "scope": "객체 저장소, 인덱스와 트랜잭션"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "학생 번호로 한 명씩 조회하던 화면에 반별 목록이 생겼습니다. 학생 번호를 없애야 할까요?",
    "answer": "학생 번호는 개별 레코드의 키로 두고 반을 기준으로 여러 명을 찾는 인덱스를 추가할 수 있습니다."
  }
}
---

오프라인 노트 앱에 글이 5천 개 있습니다. 제목 하나를 고치려고 전체 노트 배열을 문자열로 풀었다가 다시 저장하면 긴 본문까지 계속 처리하게 됩니다.

노트 번호를 키로 쓰는 객체 저장소를 만들면 37번 노트만 읽어 수정할 수 있습니다. 날짜별 목록이 필요하면 수정 시각에 인덱스를 두고 원하는 기간을 순서대로 찾습니다.

저장에 성공했다는 표시도 주의합니다. 한 요청이 성공한 뒤 같은 트랜잭션의 다음 작업에서 실패할 수 있습니다. 함께 묶은 변경이 모두 반영됐다고 알리려면 트랜잭션의 완료를 확인합니다.
