---
{
  "id": "index-interpolation",
  "name": "관측 간격을 반영하는 선형 보간",
  "aliases": [
    "Index Interpolation",
    "선형 보간"
  ],
  "tags": [
    "pandas",
    "결측 대체"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "선형 보간은 양쪽 관측점을 직선으로 연결했다고 가정하고 두 점 사이에서 빠진 값을 위치에 비례해 추정하는 방법입니다.",
  "summary": "표에서 가운데 행이 실제 시간으로도 가운데라는 보장은 없습니다. 숫자 인덱스가 경과 시간을 나타낸다면 인덱스의 차이를 계산에 사용할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pandas-isna"
    },
    {
      "type": "compare",
      "id": "forward-fill-limit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.Series.interpolate.html",
      "title": "pandas · Series.interpolate",
      "scope": "interpolate의 linear와 index 방식이 참조하는 간격",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "주행 거리 표시가 2시에는 100km, 5시에는 160km입니다. 4시 값을 130km로 넣어도 될까요?",
    "answer": "일정한 속도를 가정하면 세 시간 중 두 시간이 지났으므로 40km를 더한 140km입니다. 130km는 시간으로도 정중앙일 때의 추정값입니다."
  }
}
---

가열을 시작할 때 물 온도는 10도이고 10분 뒤에는 30도입니다. 2분째 값은 빠져 있습니다. 표에는 0분, 2분, 10분 세 행만 있습니다.

일정하게 온도가 올랐다면 분당 2도가 오릅니다. 2분은 전체 10분의 5분의 1이므로 온도 차 20도의 5분의 1인 4도를 더해 14도로 추정합니다.

pandas의 interpolate에서 기본 linear 방식은 행 간격이 같다고 보아 중간 행을 20도로 채웁니다. 경과 분을 숫자 인덱스로 두고 method='index'를 쓰면 실제 위치를 반영해 14도가 나옵니다.

가열기가 중간에 멈췄다면 직선이라는 가정이 맞지 않을 수 있습니다. 보간한 값은 관측값과 구별해 두고 실시간 예측에 미래 관측을 끌어오지 않도록 합니다.
