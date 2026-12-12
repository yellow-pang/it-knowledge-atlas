---
{
  "id": "csv-na-markers",
  "name": "CSV 결측 표식 지정",
  "aliases": [
    "CSV Missing Value Markers",
    "na_values"
  ],
  "tags": [
    "CSV",
    "결측치"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "결측 표식은 파일에 적힌 특정 문자열을 값이 누락된 상태로 해석하기로 정한 표시입니다.",
  "summary": "같은 NA라는 글자가 지역 분류에서는 유효한 코드이고 검사 결과에서는 값이 없다는 뜻일 수 있습니다. 결측 표식을 열 단위로 합의합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "csv-column-types"
    },
    {
      "type": "related",
      "id": "sql-null"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.read_csv.html",
      "title": "pandas · read_csv",
      "scope": "keep_default_na와 열별 na_values의 조합",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 장비가 신호를 받지 못하면 -1을 씁니다. 기온과 신호 열 모두에서 -1을 결측으로 바꾸면 무슨 일이 생길까요?",
    "answer": "영하 1도라는 실제 관측값이 사라집니다. 신호 열에만 해당 표식을 적용하고 기온의 유효 범위는 따로 검사합니다."
  },
  "comparisonTable": {
    "caption": "같은 입력에 열별 결측 규칙을 적용한 결과",
    "columns": [
      "파일의 값",
      "지역 열",
      "무게 열"
    ],
    "rows": [
      [
        "NA",
        "북미 코드",
        "결측"
      ],
      [
        "빈칸",
        "빈 문자열",
        "결측"
      ]
    ]
  }
}
---

배송 파일에서 지역 코드 NA는 북미를 가리키고 무게 열의 NA는 아직 무게를 재지 않았다는 뜻입니다. 두 칸을 모두 결측으로 읽으면 북미 배송 물량이 지역 집계에서 빠질 수 있습니다.

pandas의 read_csv는 기본 결측 표식에 NA를 포함합니다. keep_default_na=False로 이 목록을 끄고 na_values={'weight':['NA','']}로 무게 열에서만 NA와 빈칸을 결측으로 지정해 봅니다.

이때 지역 열의 빈칸은 빈 문자열로 남습니다. 빈 지역도 결측으로 다루려면 해당 열의 규칙에 빈 문자열을 따로 넣어야 합니다.

이미 결측으로 바뀐 값만 봐서는 원래 코드와 빈칸을 구별하기 어렵습니다. 처음에는 작은 표본에서 원문과 변환 뒤 지역별 건수, 누락된 무게 수를 나란히 확인합니다.
