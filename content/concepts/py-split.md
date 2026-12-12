---
{
  "id": "py-split",
  "name": "문자열 분리와 빈 항목",
  "aliases": [
    "str.split",
    "구분자 분리"
  ],
  "tags": [
    "Python",
    "빈 필드"
  ],
  "domains": [
    "programming"
  ],
  "definition": "split은 문자열을 구분자에 따라 여러 조각으로 나눠 리스트로 돌려주는 메서드입니다.",
  "summary": "파이썬에서는 구분자를 생략하면 연속된 공백을 한 경계로 봅니다. 반면 구분자를 직접 주면 두 구분자가 붙어 있을 때 그 사이에 빈 항목이 생깁니다.",
  "relations": [
    {
      "id": "py-strip",
      "type": "prerequisite"
    },
    {
      "id": "ordered-list",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Types",
      "url": "https://docs.python.org/3/library/stdtypes.html",
      "checked": "2026-12-12",
      "scope": "str.split에서 구분자 생략과 명시의 차이, maxsplit"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "\"A  B\"에 split()과 split(\" \")을 각각 적용하면 항목이 몇 개일까요? 두 칸의 공백이 어떤 차이를 만드나요?",
    "answer": "인수를 생략하면 두 단어만 남습니다. 공백 한 칸을 명시하면 두 구분자 사이에 빈 문자열이 끼므로 세 항목입니다."
  },
  "comparisonTable": {
    "caption": "연락처 처리에서 빈 칸 읽기",
    "columns": [
      "입력",
      "호출",
      "항목 수"
    ],
    "rows": [
      [
        "가,,나",
        "split(\",\")",
        "3"
      ],
      [
        "가 나",
        "split()",
        "2"
      ],
      [
        "가,",
        "split(\",\")",
        "2"
      ]
    ]
  }
}
---

기록 한 줄이 "서울,,오후"입니다. 순서대로 지점, 담당자, 시간대를 나타내며 담당자는 아직 정하지 않았습니다. 값 자체에는 쉼표가 없다고 가정합니다.

이 줄에 split(",")을 적용하면 ["서울", "", "오후"]가 나옵니다. 빈 문자열을 무조건 빼면 오후가 두 번째 칸으로 이동해 담당자로 잘못 읽힙니다.

이번에는 사람이 띄어 쓴 "  서울   오후 "를 검색어로 받습니다. split()은 앞뒤 공백을 버리고 중간의 연속 공백으로 한 번 나눠 두 단어를 줍니다. 위치가 의미를 갖는 고정된 칸과 단어 목록에는 다른 규칙이 필요합니다.
