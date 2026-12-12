---
{
  "id": "for-loop-range",
  "name": "반복문과 range의 범위",
  "aliases": [
    "for문",
    "반복문",
    "파이썬 range",
    "For Loop"
  ],
  "tags": [
    "Python",
    "반복 횟수",
    "누적 합",
    "종료 조건",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬의 for 반복문은 주어진 항목을 하나씩 꺼내 실행하며, range는 시작값과 끝 경계, 일정한 간격으로 정수의 범위를 나타냅니다.",
  "summary": "range에서 끝 경계는 포함되지 않습니다. 먼저 반복 변수에 들어갈 수를 차례로 적고, 반복할 때마다 누적값이 어떻게 달라지는지 기록하면 결과를 예측할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "variable-assignment"
    },
    {
      "type": "related",
      "id": "ordered-list"
    },
    {
      "type": "related",
      "id": "conditional-branch"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · 4.2–4.3 for Statements and range",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "checked": "2026-12-12",
      "scope": "for가 항목을 순회하는 순서와 range의 시작값·종료 경계·증가 폭"
    },
    {
      "title": "Python 3 · 7.2 Assignment statements",
      "url": "https://docs.python.org/3/reference/simple_stmts.html",
      "checked": "2026-12-12",
      "scope": "오른쪽 식을 평가한 뒤 이름을 결과에 연결하는 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명·예시·회상 문답을 작성하고 공식 문서와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "total을 0으로 두고 파이썬에서 range(6, 0, -2)의 값을 차례로 i에 넣고 매번 total = total + i를 실행합니다. i의 순서와 마지막 total은 얼마인가요? 간격만 2로 바꾸면 어떻게 될까요?",
    "answer": "6, 4, 2가 들어가고 합은 12입니다. 끝 경계인 0은 포함되지 않습니다. 간격이 양수 2가 되면 시작값 6이 이미 끝 경계 0보다 커서 한 번도 실행되지 않고 total은 0입니다."
  }
}
---

서가에 번호가 1부터 9까지인 칸이 있습니다. 짝수 번호만 순서대로 확인하려고 파이썬에서 range(2, 10, 2)의 값을 차례로 i에 넣습니다. 첫 값은 2, 끝 경계는 10, 다음 값으로 넘어갈 때 더하는 수는 2입니다.

첫 차례에는 i가 2이고 다음에는 4입니다. 6, 8까지 처리한 뒤 다음 수는 10이므로 더 진행하지 않습니다. 10번 칸을 읽는 일은 없습니다.

확인한 칸 번호의 합을 구해 봅시다. 반복 전에 total = 0을 한 번 실행합니다. 반복하는 동안 total = total + i를 실행하면 total은 2, 6, 12, 20 순서로 변합니다.

초기화 문장이 반복문 안에서 매번 덧셈 직전에 실행되면 이전 값이 계속 사라집니다. 같은 네 개의 칸을 확인해도 마지막에는 8만 남습니다. 합이 예상보다 작다면 초기화 문장의 들여쓰기부터 확인합니다.
