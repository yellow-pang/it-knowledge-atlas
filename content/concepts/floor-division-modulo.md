---
{
  "id": "floor-division-modulo",
  "name": "정수의 몫과 나머지",
  "aliases": [
    "나머지 연산",
    "바닥 나눗셈",
    "Modulo",
    "Floor Division"
  ],
  "tags": [
    "Python",
    "정수 나눗셈",
    "페이지 계산",
    "%",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬에서 두 정수를 나눌 때 //는 나눈 값을 내림한 정수 몫을, %는 원래 수에서 그 몫과 나누는 수의 곱을 뺀 나머지를 구합니다.",
  "summary": "한 쪽에 담을 수 있는 개수가 정해져 있다면 몫으로 가득 찬 쪽 수를 구하고 나머지로 마지막 쪽을 더 만들어야 하는지 판단합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "data-type-conversion"
    },
    {
      "type": "related",
      "id": "keyset-pagination"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · 6.7 Binary arithmetic operations",
      "url": "https://docs.python.org/3/reference/expressions.html",
      "checked": "2026-12-12",
      "scope": "정수의 바닥 나눗셈과 나머지의 부호 및 두 연산의 관계"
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
    "question": "한 상자에 6개씩 넣을 때 물품이 24개와 25개인 경우 필요한 상자 수는 각각 얼마인가요? 파이썬에서 -7 // 3과 -7 % 3도 구해 보세요.",
    "answer": "24개는 몫이 4이고 나머지가 0이라 4상자입니다. 25개는 1개가 남아 5상자입니다. -7을 3으로 나눈 값은 내림하면 -3이고, -7 = 3 × (-3) + 2이므로 나머지는 2입니다."
  }
}
---

검색 결과 43건을 한 쪽에 20건씩 보여 줍니다. 파이썬에서 43 // 20은 2이고 43 % 20은 3입니다. 두 쪽을 가득 채운 뒤에도 세 건을 보여 줄 자리가 더 필요합니다.

세 번째 쪽을 만들어야 하는 이유를 식으로 확인해 봅시다. 20 × 2 + 3은 원래 건수 43과 같습니다. 40건이었다면 20 × 2 + 0이 되어 두 쪽으로 끝납니다. 나머지가 0일 때도 무조건 한 쪽을 더하면 마지막에 빈 쪽이 생깁니다.

파이썬의 //가 음수를 다루는 방식에도 유의합니다. -5를 2로 나누면 -2.5이고 이를 내림하면 -3입니다. 이때 -5 = 2 × (-3) + 1이므로 -5 % 2는 1입니다.

페이지 크기는 양의 정수로 정해야 합니다. 0으로 나누면 몫과 나머지를 구하는 두 연산 모두 오류가 납니다.
