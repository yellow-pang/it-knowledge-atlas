---
{
  "id": "git-blame",
  "name": "줄 단위 변경 출처",
  "aliases": [
    "git blame"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "git blame은 파일의 각 줄이 현재 모습으로 남는 데 관련된 마지막 변경 커밋을 찾아 표시합니다.",
  "summary": "줄에서 출발해 맥락을 찾는 단서입니다. 마지막으로 손본 커밋이 규칙을 처음 정한 커밋과 다를 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-log"
    },
    {
      "type": "related",
      "id": "git-show"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-blame Documentation",
      "url": "https://git-scm.com/docs/git-blame",
      "checked": "2026-12-12",
      "scope": "행 범위와 마지막 수정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "삭제된 조건문이 언제 사라졌는지 현재 파일의 blame만으로 찾기 어려운 이유는 무엇일까요?",
    "answer": "삭제된 줄은 현재 파일에 남아 있지 않습니다. 과거 버전이나 경로별 변경 이력에서 삭제 전후의 차이를 살펴야 합니다."
  }
}
---

결제 금액을 반올림하는 42번째 줄의 이유를 묻는 문의가 왔습니다. git blame -L 40,44 -- price.js로 좁혀 보니 다섯 줄 모두 같은 날 수정됐습니다.

해당 커밋을 열어 보니 들여쓰기와 공백만 바꾼 일괄 정리였습니다. -w로 공백 차이를 무시하거나 그 커밋보다 앞선 버전에서 같은 계산을 찾아가야 업무 규칙을 도입한 맥락에 가까워집니다.

계산이 언제 바뀌었는지 찾은 뒤에는 당시의 테스트와 변경 설명을 함께 읽습니다. 줄 옆의 사람 이름만으로 현재 오류의 원인이나 설계 의도를 단정할 수 없습니다.
