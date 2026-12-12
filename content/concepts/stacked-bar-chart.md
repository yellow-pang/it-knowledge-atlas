---
{
  "id": "stacked-bar-chart",
  "name": "누적 막대그래프",
  "aliases": [
    "Stacked Bar Chart",
    "쌓은 막대 차트"
  ],
  "tags": [
    "시각화",
    "구성비"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "누적 막대그래프는 한 범주에 속하는 여러 부분을 같은 방향으로 차례로 쌓아 전체 크기와 각 부분의 기여를 보여 주는 그림입니다.",
  "summary": "부분이 서로 겹치지 않고 더한 값이 전체가 될 때 알맞습니다. 구성비만 볼지 전체 건수까지 비교할지 정하면 어떤 높이를 쓸지 결정할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "horizontal-bar-chart"
    },
    {
      "type": "related",
      "id": "weighted-average"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.bar.html",
      "title": "Matplotlib · bar",
      "scope": "bar의 bottom으로 각 부분의 시작 위치를 지정하는 방식",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A반은 10명 중 5명, B반은 40명 중 20명이 참여했습니다. 백분율 누적 막대에서 두 막대가 같아 보이는 이유는 무엇인가요?",
    "answer": "각 반의 총인원으로 나누면 모두 참여율이 50%입니다. 실제 참여 인원의 차이도 알려야 한다면 총인원이나 참여 인원을 함께 적습니다."
  }
}
---

첫째 주 고객 문의는 전화 30건과 채팅 10건, 둘째 주는 전화 20건과 채팅 20건입니다. 전화 문의를 먼저 그리고 그 높이인 30과 20에서 각각 채팅 막대를 시작합니다.

Matplotlib의 bar에서 두 번째 층의 bottom에 첫 번째 높이를 주면 두 주의 총높이는 모두 40이 됩니다. 채팅 비율은 첫째 주 25%에서 둘째 주 50%로 늘었습니다.

주마다 총건수가 다르다면 각 부분을 해당 주 총건수로 나누고 전체를 100%로 맞춘 그림이 구성비 비교에 유용합니다. 이때 실제 전체 물량 차이는 보이지 않아 별도 숫자가 필요합니다.

고객 수를 셀 때는 한 사람이 전화와 채팅을 모두 썼을 수 있습니다. 채널별 사용자 수를 그대로 쌓아 올리면 실제 고유 고객 수를 넘을 수 있습니다.
