---
{
  "id": "histogram-chart",
  "name": "도수분포를 그리는 히스토그램",
  "aliases": [
    "Frequency Histogram",
    "도수분포도"
  ],
  "tags": [
    "시각화",
    "분포"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "히스토그램은 수치의 범위를 연속된 구간들로 나누고 각 구간의 관측 수나 밀도를 붙어 있는 막대로 나타낸 그림입니다.",
  "summary": "막대가 몰린 위치를 보면 값이 많이 나타난 범위를 알 수 있습니다. 구간의 경계나 폭을 바꾸면 같은 자료도 모양이 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "fixed-bin-cut"
    },
    {
      "type": "related",
      "id": "sample-quantile"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.hist.html",
      "title": "Matplotlib · hist",
      "scope": "hist의 구간별 도수와 밀도에 따른 막대 면적",
      "checked": "2026-12-12"
    },
    {
      "url": "https://numpy.org/doc/stable/reference/generated/numpy.histogram.html",
      "title": "NumPy · histogram",
      "scope": "histogram의 구간 경계 규칙과 마지막 구간",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 구간에 각각 열 건씩 들어 있고 폭은 1분과 5분입니다. 밀도로 그리면 어느 막대가 더 높을까요?",
    "answer": "면적은 같지만 폭이 좁은 1분 구간이 다섯 배 높습니다. 밀도에 구간 폭을 곱해야 해당 구간의 비율을 얻습니다."
  }
}
---

택배 대기 시간이 1분, 2분, 4분, 5분, 9분, 10분입니다. 0분, 5분, 10분을 경계로 구간을 만들어 대기 시간을 세어 봅니다.

NumPy와 Matplotlib의 히스토그램은 마지막 구간을 제외하면 오른쪽 경계를 빼고 셉니다. 첫 구간에는 1, 2, 4가 들어가고 두 번째에는 5, 9와 마지막 경계인 10까지 들어갑니다. 두 막대는 각각 세 건입니다.

같은 자료를 1분 단위로 나누면 비어 있는 구간과 특정 시각의 관측을 볼 수 있지만 자료가 적을 때는 우연한 빈자리도 두드러집니다.

폭이 다른 구간을 쓰면서 막대 면적으로 관측 비율을 읽게 하려면 높이에 밀도를 사용합니다. 이때 높이는 해당 구간 비율을 구간 폭으로 나눈 값이므로 높이만 보고 건수를 비교하지 않습니다.
