---
{
  "id": "command-pattern",
  "name": "커맨드 패턴",
  "aliases": [
    "Command Pattern"
  ],
  "tags": [
    "행동 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "커맨드 패턴은 실행할 요청과 필요한 정보를 객체에 담아 요청을 만드는 쪽과 실행하는 쪽을 분리합니다.",
  "summary": "하나의 동작을 여러 입력 방식에서 공유하거나 실행할 작업을 보관할 수 있습니다. 실행 취소에 필요한 정보는 별도로 설계합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "information-hiding"
    },
    {
      "type": "related",
      "id": "memento-pattern"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Command",
      "url": "https://refactoring.guru/design-patterns/command",
      "checked": "2026-12-12",
      "scope": "요청의 객체화"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "명령을 대기열에 넣은 뒤 사용자가 다른 파일을 선택했습니다. 실행 때 현재 선택만 읽으면 어떤 문제가 생길까요?",
    "answer": "처음 요청과 다른 파일에 작업할 수 있습니다. 명령 생성 시 대상을 식별할 정보를 보관하고 실행 시 유효성을 확인합니다."
  }
}
---

그림 편집기에서 도형을 오른쪽으로 옮기는 기능을 메뉴와 단축키로 제공합니다. 두 위치에서 각각 선택 상태를 읽고 좌표를 바꾸면 한쪽만 이동 기록이 남을 수 있습니다.

도형 번호와 이동 거리를 담은 이동 명령을 만듭니다. 메뉴도 단축키도 같은 명령의 실행을 요청합니다. 작업 목록에 넣었다가 나중에 실행해도 어떤 도형을 대상으로 했는지 알 수 있습니다.

화면 끝에서 이동 거리가 제한되면 10픽셀을 요청해도 4픽셀만 움직일 수 있습니다. 실행을 취소할 때 무조건 10을 빼면 틀립니다. 실제 이동 거리나 이전 위치를 기억해야 합니다.
