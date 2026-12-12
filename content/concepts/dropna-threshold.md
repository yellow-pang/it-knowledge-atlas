---
{
  "id": "dropna-threshold",
  "name": "유효한 값의 개수로 행 고르기",
  "aliases": [
    "DataFrame.dropna",
    "유효값 임계치"
  ],
  "tags": [
    "pandas",
    "표본 선택"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "유효값 임계치는 검사 대상으로 고른 칸 가운데 결측이 아닌 값이 몇 개 이상 있어야 행을 남길지 정하는 기준입니다.",
  "summary": "식별자와 메모가 채워져 있어도 측정값이 모자란 기록이 있습니다. 판단에 실제로 쓸 열만 고른 뒤 최소 개수를 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pandas-isna"
    },
    {
      "type": "related",
      "id": "sampling-bias"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.dropna.html",
      "title": "pandas · DataFrame.dropna",
      "scope": "dropna의 subset 적용 범위와 thresh의 최소 비결측 개수",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "수학 시험 응시가 필수이고 선택 시험 셋 중 하나를 더 봐야 합니다. 네 과목 중 두 개 이상 점수가 있으면 된다는 규칙으로 충분한가요?",
    "answer": "수학을 안 보고 선택 시험 두 개만 본 사람도 남습니다. 수학 점수 존재 여부와 선택 과목의 최소 개수 조건을 따로 검사해야 합니다."
  }
}
---

실내 환경 측정표에는 장소, 온도, 습도, 소음, 메모가 들어 있습니다. 세 측정 항목 가운데 두 가지 이상 기록된 시점만 분석하기로 합니다.

pandas의 dropna에서 subset에 온도, 습도, 소음을 지정하고 thresh=2를 줍니다. 온도와 소음이 있으면 메모가 비어도 남고, 습도만 있으면 장소와 메모가 있어도 빠집니다.

여기서 2는 들어 있어야 할 값의 최소 개수입니다. 세 칸 중 두 칸이 비어도 허용한다는 뜻으로 해석하면 예상한 것보다 많은 행이 사라집니다.

습기가 높은 장소에서 센서 두 개가 자주 꺼진다면 분석 대상에서 해당 장소가 유난히 많이 제외될 수 있습니다. 제거하기 전후의 장소별 건수를 비교해 결론이 어디까지 적용될지 살펴봅니다.
