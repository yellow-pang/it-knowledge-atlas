---
{
  "id": "devtools-mcp-trace",
  "name": "Chrome DevTools MCP로 느린 동작 구분하기",
  "aliases": [
    "Chrome DevTools MCP",
    "성능 추적",
    "크롬 개발자 도구"
  ],
  "tags": [
    "2026 기술 실습",
    "에이전트 도구 실습",
    "Star 실습",
    "스타 실습",
    "Chrome DevTools MCP",
    "ChromeDevTools/chrome-devtools-mcp"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Chrome DevTools MCP의 성능 추적은 브라우저 작업을 시간 순서로 기록해 어떤 구간이 길어졌는지 조사하는 방법입니다.",
  "summary": "버튼을 누르고 결과를 볼 때까지 1초가 걸려도 서버 응답에 1초가 모두 쓰였다고 단정할 수 없습니다. 요청 전후를 나누어 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "model-context-protocol"
    },
    {
      "type": "related",
      "id": "agent-browser-ref"
    },
    {
      "type": "compare",
      "id": "playwright-trace"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Chrome DevTools MCP · Features",
      "url": "https://github.com/ChromeDevTools/chrome-devtools-mcp",
      "checked": "2026-12-12",
      "scope": "성능 추적과 분석 기능 및 실사용자 자료 조회 때 URL을 보낼 수 있다는 안내"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "클릭 0, 요청 시작 50, 응답 완료 250, 표시 900밀리초입니다. 응답 완료 후 얼마나 걸렸고 어떤 결론을 유보해야 할까요?",
    "answer": "표시까지 650밀리초가 더 걸렸습니다. 추적 자료를 확인하기 전에는 어느 작업이 그 시간을 차지했는지 단정할 수 없습니다."
  }
}
---

개인 자료가 없는 연습 화면에서 클릭을 0밀리초로 둡니다. 요청 시작이 100밀리초, 응답 완료가 350밀리초, 결과가 화면에 나타난 때가 1,000밀리초라고 합시다.

이 사례에서 요청을 기다린 구간은 250밀리초이고 응답 완료 후 표시까지는 650밀리초입니다. 응답이 온 뒤의 긴 구간부터 조사할 이유가 있습니다. 그 시간 전체가 그리기에 쓰였다는 뜻은 아닙니다.

Chrome DevTools MCP는 브라우저의 성능 추적을 기록하고 분석하는 기능을 제공합니다. 긴 구간에 스크립트 작업과 레이아웃 계산, 다른 요청이 있었는지 찾아보고 같은 조건에서 반복합니다.

도구 설정에 따라 실사용자 통계를 얻기 위해 추적 대상 URL이 외부로 전달될 수 있습니다. 공개해도 되는 예시 주소와 가상 데이터로 연습하세요.
