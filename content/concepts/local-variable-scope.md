---
{
  "id": "local-variable-scope",
  "name": "지역 변수와 이름의 유효 범위",
  "aliases": [
    "지역 변수",
    "변수의 유효 범위",
    "Local Scope",
    "이름 공간"
  ],
  "tags": [
    "Python",
    "스코프",
    "전역 변수",
    "UnboundLocalError",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "이름의 유효 범위는 코드에서 그 이름을 사용할 수 있는 영역이고, 함수의 지역 변수는 해당 함수를 호출할 때 그 안에서 쓰는 이름입니다.",
  "summary": "같은 철자의 이름이라도 함수 안팎에서 서로 다른 값을 가리킬 수 있습니다. 대입을 따라갈 때 먼저 어느 범위의 이름이 바뀌는지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "function-parameters-return"
    },
    {
      "type": "related",
      "id": "process-memory-layout"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · 9.2 Python Scopes and Namespaces",
      "url": "https://docs.python.org/3/tutorial/classes.html",
      "checked": "2026-12-12",
      "scope": "호출별 지역 이름의 범위, 이름과 객체의 연결, global과 nonlocal의 역할"
    },
    {
      "title": "Python 3 · 4.2 Naming and binding",
      "url": "https://docs.python.org/3/reference/executionmodel.html",
      "checked": "2026-12-12",
      "scope": "함수 안의 이름을 지역 변수로 해석하는 기준과 대입 전 참조 오류"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명·예시·회상 문답을 작성하고 공식 문서와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파이썬 파일 맨 위에서 n = 10을 실행합니다. def add(n): return n + 2를 정의하고 answer = add(3)을 실행하면 answer와 함수 밖의 n은 각각 얼마인가요?",
    "answer": "answer는 5이고 함수 밖의 n은 10입니다. 매개변수 n은 호출할 때 3을 받은 지역 이름이므로 함수는 3에 2를 더합니다. 반환한 수는 함수 밖의 answer에 대입됩니다."
  }
}
---

도서관 전체의 기본 대출 기간을 파이썬 파일 맨 위에 days = 14로 적었습니다. 행사 때만 다른 기간을 안내하려고 함수 안에서 days = 7을 실행하고 이어서 return days를 실행합니다.

함수는 7을 돌려줍니다. 함수 밖에서 days를 읽으면 여전히 14입니다. 이 함수 안에서 대입한 days는 지역 이름이고, 파일 맨 위의 days는 그 파일에서 쓰는 전역 이름입니다.

그렇다면 함수 본문의 첫 줄을 days = days + 1로 바꾸면 15를 얻을까요? 매개변수로 days를 받지 않고 global과 nonlocal 선언도 없는 이 예에서는 오류가 납니다.

파이썬은 함수 안에 days에 대한 대입이 있으므로 오른쪽의 days도 지역 이름으로 해석합니다. 아직 값이 연결되지 않은 지역 이름을 읽으려 해 UnboundLocalError가 발생합니다. 기본 기간을 매개변수로 받아 계산하면 어떤 값에 하루를 더하는지 분명해집니다.
