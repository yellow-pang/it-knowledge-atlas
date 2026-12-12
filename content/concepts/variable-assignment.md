---
{
  "id": "variable-assignment",
  "name": "변수와 대입",
  "aliases": [
    "변수",
    "대입문",
    "Variable Assignment"
  ],
  "tags": [
    "Python",
    "이름",
    "값",
    "실행 순서",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬에서 변수는 값을 가리키는 이름이고, 대입은 식을 계산해 얻은 결과에 그 이름을 붙이는 동작입니다.",
  "summary": "대입문을 읽을 때는 오른쪽부터 계산하세요. 같은 이름이 양쪽에 있어도 계산할 때 쓰는 이전 값과 계산을 마친 뒤 가리키는 값을 구분할 수 있습니다.",
  "relations": [
    {
      "type": "related",
      "id": "ordered-list"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · 7.2 Assignment statements",
      "url": "https://docs.python.org/3/reference/simple_stmts.html",
      "checked": "2026-12-12",
      "scope": "오른쪽 식을 평가한 뒤 이름을 결과에 연결하는 순서"
    },
    {
      "title": "Python 3 · 3.1 Using Python as a Calculator",
      "url": "https://docs.python.org/3/tutorial/introduction.html",
      "checked": "2026-12-12",
      "scope": "수를 계산하고 변수에 대입하기, 문자열 연결, 정수 몫과 나머지"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명·예시·회상 문답을 작성하고 공식 문서와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "빈 좌석을 seats = 8로 두고 old = seats, seats = seats - 3, seats = seats + 1을 한 줄씩 실행합니다. 마지막에 old와 seats는 각각 얼마인가요?",
    "answer": "old는 8이고 seats는 6입니다. seats가 8에서 5로, 다시 6으로 바뀌어도 old는 처음 대입한 정수 8을 가리킵니다."
  }
}
---

독서 기록 앱에서 어제까지 읽은 쪽수가 12쪽입니다. 파이썬으로 pages = 12를 실행하면 다음 줄부터 pages라는 이름으로 정수 12를 읽을 수 있습니다.

오늘 네 쪽을 더 읽고 pages = pages + 4를 실행합니다. 수학의 등식처럼 읽으면 한 수가 그 수보다 4 큰 값과 같다는 이상한 문장이 됩니다. 여기서 = 기호는 오른쪽 계산을 마친 뒤 그 결과를 왼쪽 이름에 대입하라는 뜻입니다.

오른쪽의 pages를 읽을 때는 아직 12입니다. 여기에 4를 더한 값이 16이므로 다음 줄에서 pages를 읽으면 16이 나옵니다.

어제 기록도 보여 주려면 덧셈을 하기 전에 yesterday = pages를 실행해 둡니다. 이후 pages가 다른 정수를 가리켜도 yesterday는 12를 가리킵니다. 두 이름에 남은 값을 알면 오늘 읽은 양도 뺄셈으로 구할 수 있습니다.
