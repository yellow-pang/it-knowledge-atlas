---
{
  "id": "eslint",
  "name": "ESLint 규칙 검사",
  "aliases": [
    "ESLint",
    "린터",
    "정적 코드 분석"
  ],
  "tags": [
    "no-unused-vars",
    "경고 한도",
    "종료 코드",
    "미사용 변수"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "ESLint는 자바스크립트 등의 소스 코드를 분석해 프로젝트가 설정한 규칙에 어긋나는 부분을 알려 주는 도구입니다.",
  "summary": "할인 금액을 계산하고도 결제 합계에 반영하지 않았다면 계산한 변수를 한 번도 읽지 않았다는 경고가 단서가 됩니다. 경고를 없애기 전에 계산 자체가 필요했는지 살펴봅니다.",
  "relations": [
    {
      "type": "related",
      "id": "continuous-integration"
    },
    {
      "type": "compare",
      "id": "prettier"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "ESLint · Command Line Interface Reference",
      "url": "https://eslint.org/docs/latest/use/command-line-interface",
      "checked": "2026-12-12",
      "scope": "명령줄에서 검사 대상을 지정하는 법, 경고 개수 한도와 종료 코드"
    },
    {
      "title": "ESLint · no-unused-vars",
      "url": "https://eslint.org/docs/latest/rules/no-unused-vars",
      "checked": "2026-12-12",
      "scope": "선언한 뒤 읽지 않는 변수의 판정과 규칙의 적용 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "ESLint가 오류 없이 미사용 변수 경고 두 건을 찾았습니다. 경고 한도를 따로 주지 않았을 때와 --max-warnings 1을 줬을 때 종료 상태가 어떻게 다를까요? 경고를 없애면 계산 결과도 올바르다고 할 수 있을까요?",
    "answer": "기본 설정에서는 성공하고 한도가 1이면 두 건이 한도를 넘어 실패합니다. 미사용 변수를 지우기만 해도 경고가 사라질 수 있으므로 계산 결과는 기대하는 값과 따로 비교합니다."
  }
}
---

쇼핑몰의 계산 함수가 가격에서 10%를 할인하려고 discount라는 지역 변수에 값을 저장합니다. 그런데 마지막 줄에서 원래 가격만 반환합니다. 사용하지 않은 변수를 찾는 no-unused-vars 규칙이 켜져 있다면 discount가 지적될 수 있습니다.

프로젝트에서 ESLint를 설치하고 이 규칙을 경고로 설정했다고 합시다. eslint cart.js로 파일을 검사했을 때 경고만 하나 나온 경우 기본적으로 검사 명령은 성공 상태로 끝납니다. 자동 검사 화면에 성공이라고 뜨더라도 경고가 없다는 뜻은 아닙니다.

경고도 허용하지 않기로 했다면 eslint --max-warnings 0 cart.js처럼 한도를 정합니다. 같은 경고가 하나라도 나오면 허용 개수를 넘으므로 실패 상태로 끝납니다.

사용하지 않는 변수 선언을 지우면 이 경고는 사라질 수 있지만 할인은 여전히 빠져 있습니다. 할인 조건과 반환값을 확인하고 실제 가격 사례를 시험해야 업무 규칙이 지켜졌는지 알 수 있습니다.
