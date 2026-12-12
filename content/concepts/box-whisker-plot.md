---
{
  "id": "box-whisker-plot",
  "name": "상자 수염 그림",
  "aliases": [
    "Box Plot",
    "Box-and-Whisker Plot"
  ],
  "tags": [
    "시각화",
    "분포"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "상자 수염 그림은 중앙값과 두 사분위수로 분포의 중심과 폭을 보이고 정해 둔 규칙에 따라 양쪽 관측 범위와 바깥점을 표시하는 그림입니다.",
  "summary": "상자 밖에 보이는 점도 실제 관측일 수 있습니다. 수염을 어디까지 그리는지 확인하면 바깥점이 표시된 이유를 설명할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "interquartile-range"
    },
    {
      "type": "related",
      "id": "statistical-outlier"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.boxplot.html",
      "title": "Matplotlib · boxplot",
      "scope": "Matplotlib boxplot의 사분위수와 기본 수염 경계 및 경계 밖 관측",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 부서의 상자 높이와 중앙선이 같습니다. 두 부서의 모든 측정값이 비슷하게 분포한다고 확신해도 될까요?",
    "answer": "가운데 폭과 중앙값은 같아도 양 끝의 길이, 바깥점, 상자 안의 밀집 위치나 표본 수는 다를 수 있습니다. 개별 점이나 분포 그림을 추가로 봅니다."
  }
}
---

검수 시간이 1, 2, 3, 4, 5, 6, 7, 8, 30분입니다. 아래 사분위수는 3분, 중앙값은 5분, 위 사분위수는 7분이어서 상자는 3분부터 7분까지 뻗습니다.

Matplotlib의 기본 규칙은 상자 양쪽에서 사분위범위의 1.5배까지를 수염 후보로 봅니다. 여기서는 사분위범위가 4분이므로 아래 기준은 -3분이고 위 기준은 13분입니다.

수염은 기준 안에 있는 가장 바깥 관측인 1분과 8분까지 그려집니다. 13분은 계산한 경계일 뿐 실제 관측이 없어 위쪽 수염 끝은 8분입니다.

30분은 따로 점으로 표시됩니다. 특별 검수가 진행된 정상 주문인지 시간 기록 오류인지 원자료를 확인합니다. 같은 그림이라도 수염을 백분위수로 정한 경우에는 해석이 달라집니다.
