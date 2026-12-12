---
{
  "id": "agent-browser-ref",
  "name": "agent-browser의 화면 스냅샷과 요소 참조",
  "aliases": [
    "agent-browser snapshot",
    "브라우저 자동화",
    "요소 참조"
  ],
  "tags": [
    "2026 기술 실습",
    "에이전트 도구 실습",
    "Star 실습",
    "스타 실습",
    "agent-browser",
    "vercel-labs/agent-browser"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "agent-browser의 요소 참조는 관찰한 화면에서 조작할 대상을 짧은 표시로 가리키는 방법입니다.",
  "summary": "화면을 읽고 선택지를 고른 뒤 다시 화면을 읽습니다. 처음에 보였던 버튼의 번호를 새 화면에서도 같은 뜻으로 쓰면 잘못된 버튼을 고를 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "end-to-end-testing"
    },
    {
      "type": "compare",
      "id": "playwright-locator"
    },
    {
      "type": "related",
      "id": "opencode-plan"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Vercel Labs · agent-browser",
      "url": "https://github.com/vercel-labs/agent-browser",
      "checked": "2026-12-12",
      "scope": "snapshot -i로 얻는 상호작용 요소 참조와 동작 이후 페이지 재확인 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "검색 결과를 정렬한 뒤 두 번째 행에 있던 글을 다시 열려고 합니다. 이전 스냅샷의 번호 대신 무엇을 확인할까요?",
    "answer": "새 스냅샷에서 원하는 제목과 주변 정보를 찾아 현재 참조를 고릅니다. 연 뒤에는 상세 제목을 확인합니다."
  }
}
---

연습 화면을 읽은 결과에 ‘목록 @e1’, ‘그래프 @e2’가 나왔다고 합시다. 이 문자열은 예시이며 실제 번호는 그때 얻은 스냅샷에서 확인합니다.

agent-browser의 snapshot -i는 조작 가능한 요소를 중심으로 보여 줍니다. 지금 목록 보기를 열려면 현재 출력에서 목록에 해당하는 참조를 선택합니다.

전환 후에는 다시 관찰합니다. 목록에 ‘데이터베이스 인덱스’가 나타났는지 찾고 그 행을 읽을 때는 새로 확인한 참조를 사용합니다. 화면 참조를 개념의 영구 ID로 저장하면 안 됩니다.

버튼을 눌렀다는 결과만 기록하면 전환 실패를 놓칩니다. 제목과 돌아가기 버튼이 보이는지까지 확인하면 사용자가 실제로 글을 읽을 수 있었는지 알 수 있습니다.
