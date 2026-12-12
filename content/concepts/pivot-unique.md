---
{
  "id": "pivot-unique",
  "name": "한 칸에 한 값씩 넓은 표로 바꾸기",
  "aliases": [
    "DataFrame.pivot",
    "롱 투 와이드"
  ],
  "tags": [
    "pandas",
    "형태 변환"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "피벗은 지정한 두 기준의 값을 행 이름과 열 이름으로 펼치고 교차하는 칸마다 해당 관측값을 배치하는 변환입니다.",
  "summary": "이미 한 칸에 넣을 값이 하나씩 정해져 있다면 계산 없이 표의 모양만 바꿀 수 있습니다. 같은 칸에 두 값이 배정된다면 무엇을 남길지 먼저 결정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "melt-table"
    },
    {
      "type": "compare",
      "id": "group-transform"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.pivot.html",
      "title": "pandas · DataFrame.pivot",
      "scope": "pivot의 행과 열 조합별 유일성 요구 및 중복 시 ValueError",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "학생별 과목 점수표로 펼치는데 같은 학생의 같은 과목에 80점이 두 번 있습니다. 값이 같으면 pivot이 성공할까요?",
    "answer": "점수가 같아도 행과 열의 조합이 두 번 나타나므로 실패합니다. 재시험인지 중복 입력인지 확인한 뒤 회차 또는 대표 점수 규칙을 반영합니다."
  }
}
---

측정표에 방, 요일, 전력량이 있습니다. 1번 방의 월요일은 5, 화요일은 6이고 2번 방은 화요일의 8만 기록돼 있습니다.

pandas의 pivot에 index로 방, columns로 요일, values로 전력량을 지정합니다. 방이 행이 되고 요일이 열이 됩니다. 2번 방의 월요일처럼 자료에 없던 조합은 결측으로 남습니다.

1번 방의 월요일이 오전 5와 오후 7로 두 번 나온다면 두 값이 같은 칸을 차지하려 합니다. pivot은 임의로 하나를 고르지 않고 중복된 조합 때문에 오류를 냅니다.

오전과 오후의 차이가 필요하면 시간대를 행 기준에 추가할 수 있습니다. 하루 사용량을 원한다면 측정값이 구간별 사용량인지 누적 계량기 값인지 확인해 계산 방법을 먼저 정합니다.
