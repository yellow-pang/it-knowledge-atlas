---
{
  "id": "py-unpack",
  "name": "여러 값의 순서대로 풀기",
  "aliases": [
    "Sequence Unpacking",
    "파이썬 언패킹"
  ],
  "tags": [
    "Python",
    "다중 대입"
  ],
  "domains": [
    "programming"
  ],
  "definition": "언패킹은 순회할 수 있는 자료에서 값을 차례로 꺼내 여러 대입 대상에 배정하는 동작입니다.",
  "summary": "각 자리에 붙인 이름을 보고 자료의 뜻을 파악할 수 있습니다. 별표 없는 평평한 대입에서는 꺼낼 값의 수와 받을 자리의 수가 같아야 합니다.",
  "relations": [
    {
      "id": "py-tuple",
      "type": "prerequisite"
    },
    {
      "id": "function-parameters-return",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Simple statements",
      "url": "https://docs.python.org/3/reference/simple_stmts.html",
      "checked": "2026-12-12",
      "scope": "대입 대상 목록과 우변 평가 순서, 값의 개수 일치 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "x, y = (4, 9) 다음에 x, y = x + y, x를 실행합니다. 결과는 무엇이고 새 우변에 값이 세 개라면 어떻게 될까요?",
    "answer": "x는 13, y는 4입니다. 두 번째 우변의 x도 대입 전 4입니다. 별표 없이 두 자리에 세 값을 풀려고 하면 ValueError가 납니다."
  }
}
---

경기 결과를 (3, 1)로 받았습니다. 앞 숫자는 홈팀, 뒤 숫자는 원정팀 득점입니다. home, away = result를 실행하면 home에 3, away에 1이 연결됩니다.

축약 화면에서 두 팀을 거꾸로 표시하기 위해 home, away = away, home을 씁니다. 파이썬은 오른쪽의 두 값을 먼저 읽습니다. 이전 away의 1과 이전 home의 3을 준비한 뒤 왼쪽 순서대로 배정합니다.

home = away를 먼저 실행하고 다음 줄에서 away = home을 실행한다면 두 값이 모두 1이 됩니다. 두 번째 문장을 시작할 때 이미 home이 바뀌었기 때문입니다. 우변을 언제 평가했는지가 결과를 가릅니다.
