---
{
  "id": "prettier",
  "name": "Prettier 코드 서식 정리",
  "aliases": [
    "Prettier",
    "프리티어",
    "코드 포매터"
  ],
  "tags": [
    "자동 서식",
    "들여쓰기",
    "변경 비교",
    "서식 검사"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Prettier는 소스 코드의 구조를 읽어 들여쓰기와 줄바꿈 같은 서식을 일관된 형태로 정리하는 도구입니다.",
  "summary": "버튼 문구 한 줄을 바꿨는데 파일 전체가 달라 보일 수 있습니다. 팀이 같은 서식 규칙을 쓰고 서식 변경을 기능 수정과 나누면 검토자가 동작이 달라진 부분을 찾기 쉽습니다.",
  "relations": [
    {
      "type": "related",
      "id": "git-commit"
    },
    {
      "type": "related",
      "id": "continuous-integration"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prettier · CLI",
      "url": "https://prettier.io/docs/cli",
      "checked": "2026-12-12",
      "scope": "검사와 파일 덮어쓰기 옵션의 차이, 검사 실패 상태와 적용 대상 제한"
    },
    {
      "title": "prettier/prettier · README",
      "url": "https://github.com/prettier/prettier",
      "checked": "2026-12-12",
      "scope": "정해진 형식에 따라 코드를 다시 출력하는 도구의 목적"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "자동 검사 서버에서는 서식 위반만 알리고 개발자는 cart.js 한 파일만 정리하려고 합니다. 각각 어떤 Prettier 옵션을 쓰며 검사에서 종료 코드 1이 나온 경우 무엇을 확인할까요?",
    "answer": "서버에서는 --check로 검사하고 개발자는 prettier cart.js --write로 파일을 정리합니다. --check의 종료 코드 1은 서식이 맞지 않음을 뜻하므로 해당 파일과 적용한 설정을 확인합니다."
  }
}
---

두 사람이 같은 파일을 수정합니다. 한쪽은 긴 함수 호출을 한 줄로 쓰고 다른 쪽은 인수마다 줄을 바꿉니다. 편집기를 바꿀 때마다 서로 다른 서식이 적용되면 실제 동작을 고친 줄이 다른 변경 사이에 묻힙니다.

Prettier가 설치된 환경에서 prettier cart.js --check를 실행하면 현재 서식이 도구의 결과와 맞는지 알 수 있습니다. 서식이 다르면 파일 이름을 알리고 종료 코드 1을 반환합니다. 이 검사는 파일을 다시 쓰지 않습니다.

prettier cart.js --write는 지정한 파일을 정리해 저장합니다. 여러 파일을 대상으로 고르면 의도하지 않은 변경까지 생길 수 있으므로 어떤 경로가 대상인지 살피고 정리 전후의 차이를 확인합니다.

서식이 맞는 코드에도 잘못된 세율이나 빠진 할인 조건이 남을 수 있습니다. 자동 검사에서는 서식 불일치와 동작 오류를 구별해 어느 부분을 고쳐야 할지 알려 주는 편이 좋습니다.
