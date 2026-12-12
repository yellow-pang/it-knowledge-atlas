---
{
  "id": "numeric-coercion",
  "name": "숫자 변환 실패 구분하기",
  "aliases": [
    "Numeric Coercion",
    "to_numeric"
  ],
  "tags": [
    "형 변환",
    "품질 검사"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "숫자 변환은 문자열 등으로 들어온 값을 계산 가능한 수로 바꾸고 읽을 수 없는 값을 정해진 방식으로 처리하는 과정입니다.",
  "summary": "변환 실패를 결측으로 넘기면 집계는 이어지지만 문제가 있던 입력도 사라져 보일 수 있습니다. 원래 비어 있던 값과 변환에 실패한 값을 나누어 셉니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "csv-column-types"
    },
    {
      "type": "related",
      "id": "csv-na-markers"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.to_numeric.html",
      "title": "pandas · to_numeric",
      "scope": "to_numeric의 raise와 coerce가 변환 불가능한 입력에 미치는 영향",
      "checked": "2026-12-12"
    },
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/user_guide/missing_data.html",
      "title": "pandas · Working with missing data",
      "scope": "결측 여부를 판정하는 isna",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "온도 원문에 22도와 22가 섞여 있습니다. 변환에 실패한 행을 모두 지우기 전에 무엇을 확인할까요?",
    "answer": "단위가 명시된 값만 빠질 가능성이 있습니다. 원문에서 실패한 형태와 단위를 확인하고 같은 단위임이 확실하면 단위 표기를 분리한 뒤 다시 변환합니다."
  }
}
---

측정 열에 문자열 15, 점검중, 원래부터 비어 있던 값이 차례로 들어왔습니다. 점검중을 0으로 간주하면 실제로 측정한 0과 구별하기 어렵고 평균도 달라집니다.

pandas의 to_numeric은 기본 설정에서 숫자로 읽을 수 없는 입력을 만나면 오류를 냅니다. errors='coerce'를 선택하면 변환을 계속하고 읽기 어려운 칸을 결측으로 둡니다.

변환 후 누락은 두 건입니다. 원래 값이 있으면서 변환 뒤에만 결측이 된 행을 고르면 점검중 한 건이 남습니다. 장비 상태를 다른 열로 분리할지 검토할 수 있습니다.

숫자로 읽힌 값에도 단위나 허용 범위 문제가 있을 수 있습니다. 변환 성공 비율과 업무 규칙 통과 비율은 따로 보고합니다.
