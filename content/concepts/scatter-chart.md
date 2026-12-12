---
{
  "id": "scatter-chart",
  "name": "산점도",
  "aliases": [
    "Scatter Plot",
    "산포도"
  ],
  "tags": [
    "시각화",
    "연관성"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "산점도는 한 관측에서 얻은 두 값을 가로와 세로 좌표로 삼아 관측마다 점을 찍은 그림입니다.",
  "summary": "점들의 방향과 모인 모양을 보면 직선에서 벗어난 관계나 다른 묶음을 발견할 수 있습니다. 한 위치에 여러 관측이 겹칠 수 있다는 점도 살핍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pearson-correlation"
    },
    {
      "type": "related",
      "id": "sample-covariance"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.scatter.html",
      "title": "Matplotlib · scatter",
      "scope": "scatter의 x와 y 좌표 쌍 및 점의 크기와 색상과 투명도 설정",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "반 학생 30명의 두 과목 점수를 그렸더니 23개 점만 보입니다. 빠진 학생이 일곱 명이라고 바로 말할 수 있을까요?",
    "answer": "같은 점수 쌍을 가진 학생이 있을 수 있습니다. 유효한 좌표 쌍의 수와 서로 다른 쌍의 수를 비교하고 결측 행도 별도로 확인합니다."
  }
}
---

파일 크기와 변환 시간을 분석합니다. 2MB짜리 파일 두 개가 각각 4초와 9초 걸렸다면 가로 위치 2에 높이가 4와 9인 두 점이 생깁니다. 같은 크기에서도 처리 시간이 다름을 바로 볼 수 있습니다.

세 번째 2MB 파일도 4초 걸리면 기존 점과 완전히 겹칩니다. 점 두 개만 보여도 관측은 세 건입니다. 점의 투명도를 조절하거나 같은 좌표의 관측 수를 따로 집계해 표시할 수 있습니다.

파일 종류에 따라 점의 색을 나눠 보면 전체에 섞여 있던 두 무리가 구분될 수 있습니다. 압축 방식 같은 다른 요인이 영향을 주는지 확인할 단서가 됩니다.

큰 파일일수록 시간이 길어 보이더라도 점의 방향만으로 원인을 정하기는 어렵습니다. 같은 장치와 형식에서 크기만 바꾼 관측을 비교하면 해석이 좀 더 분명해집니다.
