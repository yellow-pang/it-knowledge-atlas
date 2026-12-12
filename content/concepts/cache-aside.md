---
{
  "id": "cache-aside",
  "name": "캐시 어사이드",
  "aliases": [
    "Cache-Aside",
    "Cache Aside Pattern",
    "캐시 어사이드 패턴",
    "캐시 무효화"
  ],
  "tags": [
    "애플리케이션 캐시",
    "캐시 미스",
    "만료",
    "원본 데이터"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "캐시 어사이드는 앱이 먼저 캐시에서 값을 찾고, 없을 때만 원본 저장소에서 읽어 캐시를 채우는 방식입니다.",
  "summary": "반복 조회가 많은 책 소개는 처음에 한 번 읽어 두면 원본을 찾는 횟수가 줄어듭니다. 소개를 고친 뒤에는 오래된 사본을 지우고 다음 조회에서 다시 채우게 할 수 있습니다.",
  "relations": [
    {
      "type": "related",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "http-cache"
    },
    {
      "type": "related",
      "id": "cache-write-policy"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Microsoft Azure Architecture Center · Cache-Aside pattern",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside",
      "checked": "2026-12-12",
      "scope": "Solution과 Issues and considerations의 조회·갱신 순서, 만료 정책, 일관성 한계 및 갱신 순서의 위험"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "캐시와 DB에 같은 책 가격 1만 원이 있습니다. 앱이 캐시를 지운 직후 다른 요청이 DB에서 가격을 읽어 캐시에 채웠고, 그 뒤에야 DB가 1만 2천 원으로 바뀌었습니다. 캐시가 만료되기 전 다음 조회는 얼마를 읽을까요? 이 틈을 줄이는 갱신 순서는 무엇일까요?",
    "answer": "다른 요청이 예전 값 1만 원을 다시 채웠으므로 1만 원을 읽습니다. DB를 먼저 1만 2천 원으로 갱신한 뒤 캐시를 지우면 이 순서로 옛 값이 되살아나는 문제를 줄일 수 있습니다."
  }
}
---

독서 앱에서 인기 도서의 소개를 100명이 차례로 엽니다. 앱은 책 번호를 키로 삼아 임시 저장소인 캐시를 먼저 확인합니다.

첫 조회에는 값이 없어 데이터베이스(DB)에서 소개를 읽고 캐시에 넣습니다. 뒤의 99회가 같은 캐시를 쓰고 중간에 사본이 사라지거나 바뀌지 않으면 원본을 읽는 횟수는 한 번입니다.

저자가 소개를 고치면 앱은 DB에 새 내용을 저장한 다음 해당 책의 캐시를 지웁니다. 이렇게 사본을 더 쓰지 못하게 하는 일을 무효화라고 합니다. 다음 독자가 열 때 새 소개가 다시 저장됩니다.

순서를 뒤집으면 어떨까요? 캐시부터 지운 뒤 DB를 고치기 전에 다른 독자가 들어오면, 그 독자의 앱은 예전 소개를 DB에서 읽어 다시 캐시에 넣을 수 있습니다. DB 수정이 끝나도 옛 소개가 남습니다.

DB를 먼저 고쳐도 모든 문제가 사라지지는 않습니다. 그 직후 캐시 삭제가 실패하면 예전 값이 남습니다. 사본의 유효 기간을 정하고, 오래된 값이 잠시라도 위험한 업무에서는 원본을 직접 확인하는 방법도 고려합니다.
