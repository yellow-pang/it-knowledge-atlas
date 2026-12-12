---
{
  "id": "pandas-isna",
  "name": "결측 여부를 표시하는 마스크",
  "aliases": [
    "Missing Value Mask",
    "isna"
  ],
  "tags": [
    "pandas",
    "결측치"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "결측 마스크는 표의 각 위치에 값이 누락됐는지를 참과 거짓으로 표시한 표입니다.",
  "summary": "결측을 표시하는 값은 자료형마다 다를 수 있습니다. 누락 여부를 판별하는 전용 연산으로 한꺼번에 표시하면 열별 개수와 문제가 된 행을 모두 찾을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "csv-na-markers"
    },
    {
      "type": "related",
      "id": "sql-null"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/user_guide/missing_data.html",
      "title": "pandas · Working with missing data",
      "scope": "isna와 notna를 이용한 결측 판별 및 결측값의 비교 특성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "설문 답변에 미응답이라는 글자가 있는데 isna 결과가 거짓입니다. 결측 검사가 잘못됐다고 볼 수 있을까요?",
    "answer": "미응답이 일반 문자열로 남아 있다면 거짓이 맞습니다. 설문에서 그 기호의 뜻을 확인한 뒤 누락으로 분류하는 규칙을 더합니다."
  }
}
---

전화번호 열에 실제 번호, 값이 없는 칸, 빈 문자열, 공백 한 글자가 각각 들어 있습니다. 사람에게는 세 칸이 비어 보이지만 입력 단계에서 어떤 상태로 저장했는지가 중요합니다.

pandas의 isna()는 이미 결측으로 표시된 칸에 참을 줍니다. 일반 문자열인 빈 문자열과 공백은 그대로 두므로 이 표에서 참은 한 개입니다. 참을 1로 세면 열의 누락 수를 구할 수 있습니다.

누락을 찾으려고 모든 값을 특정 결측 기호와 등호로 비교하면 자료형마다 결과가 달라질 수 있습니다. 예를 들어 부동소수점의 NaN은 자신과 비교해도 같다고 나오지 않습니다.

업무상 공백만 있는 번호도 누락으로 정했다면 공백을 정리해 빈 문자열인지 검사하고 기존 결측 마스크와 합쳐 세어야 합니다.
