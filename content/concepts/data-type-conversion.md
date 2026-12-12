---
{
  "id": "data-type-conversion",
  "name": "자료형과 형 변환",
  "aliases": [
    "자료형",
    "형 변환",
    "Type Conversion"
  ],
  "tags": [
    "Python",
    "정수",
    "문자열",
    "input",
    "int",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자료형은 값의 종류와 그 값에 적용할 수 있는 연산을 정하며, 형 변환은 한 종류의 값에서 다른 종류의 값을 얻는 과정입니다.",
  "summary": "입력란에 적힌 숫자도 프로그램에서는 문자열일 수 있습니다. 같은 + 기호가 문자열 두 개를 이어 붙이기도 하고 정수 두 개의 합을 구하기도 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "variable-assignment"
    },
    {
      "type": "related",
      "id": "unicode"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Functions",
      "url": "https://docs.python.org/3/library/functions.html",
      "checked": "2026-12-12",
      "scope": "input의 문자열 반환, int의 정수 변환과 기본 진법"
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
    "question": "파이썬에서 a = \"03\"과 b = \"2\"를 차례로 실행했습니다. a + b와 int(a) + int(b)의 결과는 무엇이고, 사물함 번호의 앞자리 0을 보존하려면 어느 자료형이 알맞을까요?",
    "answer": "문자열끼리 더하면 \"032\"이고 정수로 바꿔 더하면 5입니다. 번호 표기를 그대로 보존하려면 원래 문자열을 유지합니다."
  },
  "comparisonTable": {
    "caption": "같은 입력 \"12\"와 \"3\"을 처리하는 순서",
    "columns": [
      "연산 순서",
      "결과",
      "자료형"
    ],
    "rows": [
      [
        "문자열 연결",
        "\"123\"",
        "문자열"
      ],
      [
        "연결 후 변환",
        "123",
        "정수"
      ],
      [
        "각각 변환 후 덧셈",
        "15",
        "정수"
      ]
    ]
  }
}
---

창고에 들어온 상자 수를 두 번 입력받습니다. 파이썬에서 first = input()을 실행하고 12를 입력한 뒤 second = input()에 3을 입력합니다. input은 한 줄을 읽어 끝의 줄바꿈 문자를 떼고 문자열을 돌려줍니다.

지금 first에는 문자 1과 2가 차례로 들어 있습니다. 코드에서는 따옴표로 감싸 "12"라고 적습니다. first + second를 계산하면 두 문자열이 이어져 "123"이 됩니다.

상자 수의 합이 필요하다면 int(first) + int(second)를 계산합니다. 두 문자열을 각각 정수 12와 3으로 바꾼 다음 더하므로 15가 나옵니다. 먼저 이어 붙인 뒤 int(first + second)를 실행하면 정수 123이 됩니다.

상자 번호가 "012"라면 이야기가 달라집니다. 정수로 바꾸면 12만 남아 원래 표기에 0이 몇 개 있었는지 알 수 없습니다. 입력값을 읽은 다음 어떤 계산이나 표시가 필요한지부터 확인합니다.
