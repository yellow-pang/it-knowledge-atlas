---
{
  "id": "py-args",
  "name": "가변 위치 인수와 별표 호출",
  "aliases": [
    "Python *args",
    "가변 위치 인자"
  ],
  "tags": [
    "Python",
    "인자 전달"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬에서 매개변수 이름 앞의 별표는 남은 위치 인수를 튜플로 모으며 호출할 때 값 앞의 별표는 항목을 여러 위치 인수로 펼칩니다.",
  "summary": "별표를 함수 정의에서 봤는지 호출하는 쪽에서 봤는지에 따라 읽는 방향이 달라집니다. 리스트 하나를 건네는 것과 안에 든 여러 값을 건네는 것을 구별합니다.",
  "relations": [
    {
      "id": "py-keyword-argument",
      "type": "prerequisite"
    },
    {
      "id": "py-tuple",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · More Control Flow Tools",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "checked": "2026-12-12",
      "scope": "가변 인수 목록을 튜플로 수집하고 호출 시 시퀀스를 위치 인수로 펼치는 방법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "길이를 반환하는 count(*items)에 빈 리스트를 count([])로 전달할 때와 count(*[])로 전달할 때 결과를 비교하세요.",
    "answer": "앞쪽은 빈 리스트 자체가 인수라서 1입니다. 뒤쪽은 빈 리스트에서 펼칠 항목이 없어 인수가 전달되지 않으므로 0입니다."
  }
}
---

발표 팀원 수를 세는 함수 size(team, *members)가 len(members)를 반환합니다. size("봄", "준", "서")를 호출하면 팀 이름을 제외한 두 이름이 members에 들어가므로 결과는 2입니다.

이제 names = ["준", "서"]로 준비합니다. size("봄", names)는 리스트 한 개만 추가 인수로 전달해 결과가 1입니다. members 안에는 이름 두 개를 가진 리스트가 하나 들어 있습니다.

size("봄", *names)로 호출하면 파이썬이 리스트를 먼저 풀어 두 이름을 각각 전달합니다. 팀 이름만 주고 팀원을 생략하면 members는 빈 튜플이므로 인원수는 0입니다.
