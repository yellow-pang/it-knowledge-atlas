---
{
  "id": "logarithmic-axis",
  "name": "로그 눈금 축",
  "aliases": [
    "Logarithmic Scale",
    "로그 스케일"
  ],
  "tags": [
    "시각화",
    "배율"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "로그 눈금 축은 양수의 같은 배율 변화가 그림에서 같은 거리로 나타나게 한 좌표축입니다.",
  "summary": "수량이 수십 배에서 수천 배까지 벌어질 때 작은 값의 변화도 비교할 수 있습니다. 축 사이의 거리를 절대 증가량으로 해석하면 결론이 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "line-chart"
    },
    {
      "type": "related",
      "id": "geometric-mean"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.set_yscale.html",
      "title": "Matplotlib · set_yscale",
      "scope": "set_yscale의 log 축 지정과 선형 축 선택",
      "checked": "2026-12-12"
    },
    {
      "url": "https://matplotlib.org/stable/api/scale_api.html",
      "title": "Matplotlib · Scale",
      "scope": "양수 전용 로그 척도와 밑의 의미",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "로그 축에서 2와 8의 정확히 중간에 있는 값은 산술평균 5일까요?",
    "answer": "같은 배율로 두 번 이동해야 하므로 2에서 두 배인 4, 다시 두 배인 8이 됩니다. 중간은 기하평균인 4입니다."
  }
}
---

저장소 이용량이 매달 10GB, 100GB, 1,000GB로 변했습니다. 선형 축에서는 첫 증가량 90GB보다 다음 증가량 900GB가 열 배 길게 보입니다.

세로축을 밑이 10인 로그 눈금으로 바꾸면 세 값은 각각 지수 1, 2, 3에 대응합니다. 첫 구간과 둘째 구간이 모두 열 배 성장이라 세로로 올라간 거리가 같습니다.

같은 기간마다 같은 배율로 증가하는 자료는 이 축에서 직선처럼 나타납니다. 한 달에 몇 GB의 용량을 더 준비해야 하는지 판단하려면 원래 단위의 증가량도 함께 계산해야 합니다.

일반 로그 축에는 0과 음수를 그대로 둘 수 없습니다. 이용자가 0명이었던 달을 조용히 빼면 출발 시점이 달라집니다. 그런 달을 명시하고 필요하면 선형 축을 함께 사용합니다.
