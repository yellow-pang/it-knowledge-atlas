---
{
  "id": "mode-value",
  "name": "최빈값",
  "aliases": [
    "Mode",
    "최빈수"
  ],
  "tags": [
    "기술통계",
    "대표값"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "최빈값은 관측 자료에서 나온 횟수가 가장 많은 값으로 여러 값이 같은 최다 횟수를 기록할 수도 있습니다.",
  "summary": "색상이나 기기 종류처럼 더하고 나누기 어려운 분류도 대표값을 고를 수 있습니다. 가장 흔하다는 사실이 절반을 넘는다는 뜻은 아닙니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "arithmetic-mean"
    },
    {
      "type": "compare",
      "id": "median-value"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.python.org/3/library/statistics.html#statistics.mode",
      "title": "Python statistics · mode",
      "scope": "mode가 찾는 가장 흔한 값과 multimode의 동률 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "통학 수단에서 도보 12명과 버스 12명이 가장 많습니다. 자료 순서만 바꿨는데 대표 수단이 달라졌다면 무엇을 확인할까요?",
    "answer": "두 범주가 공동 최빈값인지, 프로그램이 동점에서 먼저 나온 값만 돌려주는지 봅니다. 공동 최빈값과 각각의 인원수를 함께 보고하면 순서에 따른 혼동을 줄입니다."
  },
  "comparisonTable": {
    "caption": "무엇을 대표하려는지에 따른 선택",
    "columns": [
      "질문",
      "살펴볼 값"
    ],
    "rows": [
      [
        "모두 고르게 나누면 얼마인가",
        "산술평균"
      ],
      [
        "순서상 한가운데는 어디인가",
        "중앙값"
      ],
      [
        "가장 자주 나타나는 것은 무엇인가",
        "최빈값"
      ]
    ]
  }
}
---

안내 책자 신청에서 한국어 4건, 영어 3건, 일본어 3건이 들어왔습니다. 언어별 신청 횟수를 세면 한국어가 최빈값입니다. 하지만 한국어 신청 비율은 40%로 전체의 절반에 못 미칩니다.

영어 신청이 한 건 늘면 한국어와 영어가 네 건씩 공동 최빈값이 됩니다. 한 종류만 내놓는 도구가 어떤 규칙으로 하나를 골랐는지 확인해야 합니다.

Python의 statistics.mode는 최다 횟수가 같으면 입력에서 먼저 만난 값을 돌려줍니다. 공동 1위 전체가 필요하면 multimode로 목록을 받아 볼 수 있습니다.

신청 양식에서 같은 언어를 한글 이름과 약어로 따로 기록하면 횟수가 분산됩니다. 분류가 같은지 확인하고 통일한 뒤에야 가장 많이 쓰는 언어를 비교할 수 있습니다.
