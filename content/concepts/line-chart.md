---
{
  "id": "line-chart",
  "name": "순서대로 연결하는 꺾은선그래프",
  "aliases": [
    "Line Chart",
    "선 그래프"
  ],
  "tags": [
    "시각화",
    "시계열"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "꺾은선그래프는 순서가 있는 관측점 사이를 선분으로 연결해 변화의 방향과 크기를 나타내는 그림입니다.",
  "summary": "시간에 따른 변화를 볼 때는 같은 대상의 시각을 먼저 정렬합니다. 선으로 연결된 구간에 실제 측정이 있었는지 원래 관측점과 구분해서 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "datetime-parsing"
    },
    {
      "type": "compare",
      "id": "scatter-chart"
    },
    {
      "type": "related",
      "id": "index-interpolation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.plot.html",
      "title": "Matplotlib · plot",
      "scope": "plot이 전달받은 좌표를 선과 점으로 표현하는 방식",
      "checked": "2026-12-12"
    },
    {
      "url": "https://matplotlib.org/stable/gallery/lines_bars_and_markers/masked_demo.html",
      "title": "Matplotlib · Plotting masked and NaN values",
      "scope": "결측 시각에서 선을 끊는 방식",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지역별 매출을 가나다순으로 정렬해 하나의 선으로 이었습니다. 중간의 가파른 기울기를 매출 증가 속도로 읽어도 될까요?",
    "answer": "지역 이름의 순서에 시간 간격이라는 의미가 없습니다. 지역별 크기를 비교할 때는 공통 기준선에서 길이를 읽을 수 있는 막대가 적합합니다."
  }
}
---

측정 파일의 첫 행은 10시의 8도, 다음 행은 8시의 3도, 마지막은 9시의 5도입니다. 이 순서대로 좌표를 이어 그리면 10시에서 8시로 거슬러 갔다가 다시 9시로 향합니다.

시간이 흐른 순서로 정렬하면 8시부터 3도, 5도, 8도로 오르는 흐름이 보입니다. 두 센서의 값이 섞였다면 센서별로 나눈 뒤 각 선을 따로 그립니다.

9시와 10시 사이의 직선은 두 관측을 잇는 표시입니다. 9시 30분 온도가 정확히 6.5도로 측정됐다는 근거는 되지 않습니다. 관측점에 기호를 덧붙이면 실제 측정 시각이 분명해집니다.

오랫동안 기록이 끊긴 구간은 선도 끊거나 기간을 표시합니다. 서로 다른 길이의 시간 간격은 가로 위치에 반영해야 기울기로 변화 속도를 읽을 때 오해가 줄어듭니다.
