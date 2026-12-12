---
{
  "id": "matrix-heatmap",
  "name": "값의 크기를 색으로 나타내는 열지도",
  "aliases": [
    "Heatmap",
    "히트맵"
  ],
  "tags": [
    "시각화",
    "행렬"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "열지도는 행과 열이 만나는 각 칸의 수치를 색으로 바꾸어 여러 조합의 상대적인 크기를 한 화면에 보여 주는 그림입니다.",
  "summary": "숫자가 많은 교차표에서 값이 몰리는 구역을 찾는 데 유용합니다. 여러 그림을 나란히 놓을 때는 같은 색이 같은 수치를 뜻하는지 먼저 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pivot-aggregation"
    },
    {
      "type": "compare",
      "id": "stacked-bar-chart"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.imshow.html",
      "title": "Matplotlib · imshow",
      "scope": "imshow의 2차원 수치 배열과 색상 대응 및 vmin과 vmax 설정",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지점별 총접수 건수가 크게 다른데 하루 중 문의가 몰리는 시간의 비중을 비교하려 합니다. 각 칸을 어떻게 바꿀까요?",
    "answer": "지점별 해당 날짜 총건수로 각 시간대의 건수를 나눠 비율로 바꿉니다. 공통 비율 눈금을 쓰고 총건수가 0인 날은 비율을 정할 수 없다고 표시합니다."
  }
}
---

요일을 행에, 시간대를 열에 두고 고객 센터의 접수 건수를 채웠습니다. 월요일 오전 9시 칸만 주변보다 짙다면 이 시간에 문의가 몰리는지 원래 숫자를 확인할 수 있습니다.

한 지점의 최댓값이 20건이고 다른 지점은 200건입니다. 각 열지도에서 자체 최댓값을 가장 짙은 색으로 칠하면 두 지점의 가장 바쁜 시간이 같은 규모처럼 보입니다.

Matplotlib의 imshow에서 같은 색상표와 같은 vmin, vmax를 정하면 두 그림의 수치를 같은 기준으로 색에 대응시킬 수 있습니다. 색상 막대에는 건수 같은 단위도 적습니다.

조회하지 못한 칸을 0으로 바꾸면 영업 중 문의가 없던 경우와 구분할 수 없습니다. 결측에 별도 표시를 쓰고 행과 열의 순서를 두 그림에서 통일합니다.
