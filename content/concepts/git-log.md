---
{
  "id": "git-log",
  "name": "경로별 변경 이력",
  "aliases": [
    "git log"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "git log는 지정한 커밋에서 부모를 따라 도달할 수 있는 변경 이력을 조건에 맞춰 보여 줍니다.",
  "summary": "문제가 생긴 파일을 알면 경로로 좁히고, 특정 표현의 도입을 추적할 때는 문자열 출현 횟수가 변한 커밋을 찾습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-commit"
    },
    {
      "type": "related",
      "id": "git-bisect"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-log Documentation",
      "url": "https://git-scm.com/docs/git-log",
      "checked": "2026-12-12",
      "scope": "경로 한정과 문자열 출현 횟수 검색"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "검색어가 커밋 제목에는 없고 추가한 코드에만 있습니다. 메시지 검색과 -S 중 무엇이 알맞을까요?",
    "answer": "문자열 출현 횟수가 늘었다면 -S로 후보를 찾습니다. 메시지만 검색하면 코드에만 있는 표현은 놓칩니다."
  }
}
---

지난달부터 영수증에서 배송비가 두 번 더해집니다. 변경 제목만 검색하면 ‘주문 계산 정리’처럼 배송비가 직접 적혀 있지 않은 커밋을 놓치기 쉽습니다.

git log -- receipt.js로 먼저 해당 경로의 변경을 찾습니다. 실제 차이까지 보려면 -p 옵션을 더합니다. 파일명이 바뀌었다면 한 파일에 대해 --follow로 이전 이름의 이력도 살펴볼 수 있습니다.

git log -SshippingFee는 파일에서 그 문자열의 출현 횟수가 달라진 변경을 찾습니다. 같은 줄을 옮겨 횟수는 그대로인데 계산 순서가 바뀐 문제까지 모두 찾아 주지는 않습니다.
