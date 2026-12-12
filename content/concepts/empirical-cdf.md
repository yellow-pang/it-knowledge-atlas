---
{
  "id": "empirical-cdf",
  "name": "경험적 누적분포함수",
  "aliases": [
    "Empirical Cumulative Distribution Function",
    "ECDF"
  ],
  "tags": [
    "시각화",
    "분포"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "경험적 누적분포함수는 주어진 기준값 이하인 관측이 전체 표본의 얼마를 차지하는지 나타내는 함수입니다.",
  "summary": "완료 시한을 지킨 비율이 궁금할 때는 기준값에서 누적 비율을 읽습니다. 구간을 미리 정할 필요가 없고 같은 값이 많을수록 그 위치에서 크게 뛰어오릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sample-quantile"
    },
    {
      "type": "compare",
      "id": "histogram-chart"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.ecdf.html",
      "title": "Matplotlib · ecdf",
      "scope": "ecdf의 원자료 기반 누적 분포와 중복값 및 반대 방향 누적 옵션",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "배송의 누적 비율이 2일에서 70%, 3일에서 90%입니다. 2일을 넘겨 3일 이내에 도착한 비율은 얼마인가요?",
    "answer": "3일 이하에서 2일 이하를 뺀 20%입니다. 앞서 도착한 배송은 두 누적 비율에 모두 포함돼 한 번 빼야 합니다."
  }
}
---

배치 작업 다섯 건의 완료 시간이 2초, 3초, 3초, 7초, 9초입니다. 가로축에 시간을 놓고 세로축에는 해당 시간까지 끝난 작업의 비율을 표시합니다.

2초가 되면 한 건이 끝나 20%로 올라갑니다. 3초에는 두 건이 동시에 더해져 60%가 됩니다. 다음 관측이 7초에 있으므로 4초나 6초에서도 비율은 60%입니다.

기준이 3초 이내라면 60%를 보고합니다. 3초 미만이라면 3초와 같은 두 건은 제외해 20%입니다. 경계를 포함하는지 문구에서 먼저 확인해야 합니다.

일반적인 경험적 누적분포는 가장 큰 관측값을 만나면 1에 도달합니다. 아직 끝나지 않은 장시간 작업을 표에서 빼고 그렸다면 완료된 작업만의 분포라는 한계도 밝혀야 합니다.
