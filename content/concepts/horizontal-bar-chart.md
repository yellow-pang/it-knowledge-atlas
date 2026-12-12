---
{
  "id": "horizontal-bar-chart",
  "name": "가로 막대그래프",
  "aliases": [
    "Horizontal Bar Chart",
    "가로 막대 차트"
  ],
  "tags": [
    "시각화",
    "범주 비교"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "가로 막대그래프는 범주마다 가로 방향의 막대를 그려 수치의 크기를 길이로 비교하는 그림입니다.",
  "summary": "이름이 긴 분류도 세로로 차례차례 적을 수 있습니다. 같은 기준에서 출발한 막대의 끝을 비교하면 어떤 항목이 얼마나 큰지 읽기 쉽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "group-transform"
    },
    {
      "type": "compare",
      "id": "line-chart"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.barh.html",
      "title": "Matplotlib · barh",
      "scope": "barh의 막대 너비와 출발점 및 중복되는 범주 이름의 좌표 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "점수가 98점과 99점인 두 팀의 차이를 보이려고 막대의 왼쪽을 97점에서 잘랐습니다. 어떤 인상을 줄 수 있나요?",
    "answer": "보이는 길이가 1과 2로 두 배 차이처럼 보일 수 있습니다. 공통 0점부터 길이를 보여 주거나 점과 수치로 실제 1점 차이를 명시합니다."
  }
}
---

고객 문의를 배송 일정 변경 30건, 사용 방법 안내 20건, 결제 수단 변경 10건으로 분류했습니다. 가로축을 건수로 정하고 세 막대 모두 0에서 시작하게 놓습니다.

Matplotlib의 barh에서 막대의 너비로 각 건수를 넘기면 첫 막대는 셋째의 세 배 길이가 됩니다. 눈금을 8건부터 보이도록 잘라 놓으면 보이는 길이는 22와 2가 되어 차이가 훨씬 커 보입니다.

영업소마다 같은 문의명이 반복된다면 이름을 바로 좌표로 쓰기 전에 합산할지 따로 보여 줄지 결정합니다. 같은 범주 이름을 그대로 여러 번 넘기면 막대가 같은 위치에 겹칠 수 있습니다.

크기순으로 정렬할 때는 수치와 이름을 하나의 행으로 묶어 함께 이동합니다. 정렬 결과의 맨 위에 어떤 항목이 놓였는지도 실제 그림에서 확인합니다.
