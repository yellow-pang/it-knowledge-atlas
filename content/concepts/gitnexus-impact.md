---
{
  "id": "gitnexus-impact",
  "name": "GitNexus로 호출자와 변경 영향 구분",
  "aliases": [
    "GitNexus",
    "upstream impact",
    "호출 그래프"
  ],
  "tags": [
    "2026 기술 실습",
    "변경 영향 실습",
    "Star 실습",
    "스타 실습",
    "GitNexus",
    "abhigyanpatwari/GitNexus"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "코드 변경 영향 분석은 바꿀 함수에 의존하는 호출자를 거슬러 올라가 어떤 동작을 다시 시험할지 정하는 작업입니다.",
  "summary": "날짜 계산 함수를 고칠 때 그 함수가 쓰는 달력 도구만 보면 계산 결과를 받는 화면을 놓칩니다. 호출 방향을 반대로 따라가 보세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graphify-evidence"
    },
    {
      "type": "related",
      "id": "regression-testing"
    },
    {
      "type": "related",
      "id": "breadth-first-search"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "GitNexus · Code intelligence",
      "url": "https://github.com/abhigyanpatwari/GitNexus",
      "checked": "2026-12-12",
      "scope": "context의 호출자·의존 대상 조회, impact의 upstream 방향과 detect_changes의 변경 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "목록과 상세가 모두 이름 표시 함수를 부르고, 그 함수가 공백 정리 함수를 부릅니다. 공백 정리를 바꾸면 직접 호출자는 무엇이고 어느 화면을 시험할까요?",
    "answer": "직접 호출자는 이름 표시 함수입니다. 한 단계 더 올라가 목록과 상세에서 앞뒤 공백이 있는 같은 이름을 비교합니다."
  }
}
---

‘오늘’과 ‘기록’ 두 화면이 공통 표시 함수를 부르고, 표시 함수가 날짜 계산 함수를 부른다고 합시다. 날짜 계산 함수는 다시 날짜 변환 도구를 사용합니다.

GitNexus에서 context로 함수의 호출자와 의존 대상을 구분해 봅니다. 날짜 계산을 바꿀 때는 이 함수를 부르는 쪽을 따라가는 upstream 영향 분석이 유용합니다.

한 단계 위에는 공통 표시 함수가 있고 두 단계 위에는 두 화면이 있습니다. 날짜 변환 도구는 계산 함수가 부르는 쪽에 있으므로 이 예에서 직접 호출자 목록에 들어가지 않습니다.

그래프에 잡힌 모든 화면이 고장 났다는 뜻은 아닙니다. 같은 학습 기록을 두 화면에 넣어 날짜가 일치하는지 확인하고, 실제 변경 범위를 기준으로 검사 대상을 보완합니다.
