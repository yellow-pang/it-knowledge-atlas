---
{
  "id": "fixed-bin-cut",
  "name": "정해진 경계로 수치 구간 나누기",
  "aliases": [
    "Fixed Boundary Binning",
    "pandas.cut"
  ],
  "tags": [
    "구간화",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "기준값 구간화는 숫자 경계를 미리 지정하고 각 관측이 어느 구간에 들어가는지 범주로 바꾸는 방법입니다.",
  "summary": "기준에 정확히 맞는 값이 어느 쪽에 들어가는지를 정해야 집계가 재현됩니다. 경계 바깥의 값이 결과에서 빠지지 않는지도 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "numeric-coercion"
    },
    {
      "type": "related",
      "id": "postgres-range"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.cut.html",
      "title": "pandas · cut",
      "scope": "cut의 경계 목록과 right 및 include_lowest에 따른 구간 포함 규칙",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "합격 기준이 60점 이상입니다. 0에서 60까지와 60 초과에서 100까지로 나눈 집계에서 윗구간만 세면 누구를 놓칠까요?",
    "answer": "정확히 60점을 받은 합격자가 아랫구간에 들어갑니다. 60점을 포함하는 윗구간으로 바꾸되 최고점 100도 포함되는지 확인합니다."
  }
}
---

배달 시간을 10분 미만, 10분 이상 30분 미만, 30분 이상 60분 미만으로 나눕니다. 경계는 0, 10, 30, 60분이고 각 구간은 시작을 포함하고 끝을 제외합니다.

pandas의 cut에서 bins=[0,10,30,60]과 right=False를 지정하면 정확히 10분은 둘째 구간, 30분은 셋째 구간입니다. 기본값처럼 오른쪽을 포함하는 규칙과 결과가 다릅니다.

60분이 된 주문은 마지막 구간에도 속하지 않아 구간 결과가 결측이 됩니다. 장시간 주문을 빠뜨리지 않으려면 60분 이상이라는 구간을 추가하거나 범위 밖 건수를 따로 보고합니다.

구간을 나눈 뒤 원래 숫자를 버리면 같은 범주 안에서 얼마나 달랐는지 알기 어렵습니다. 원래 시간과 분류를 함께 남기면 다음 분석에서 기준을 바꾸기 쉽습니다.
