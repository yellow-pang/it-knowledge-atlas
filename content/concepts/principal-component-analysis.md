---
{
  "id": "principal-component-analysis",
  "name": "주성분 분석",
  "aliases": [
    "Principal Component Analysis",
    "PCA"
  ],
  "tags": [
    "차원 축소",
    "비지도학습"
  ],
  "domains": [
    "ai"
  ],
  "definition": "주성분 분석은 평균을 뺀 수치 자료를 새로운 축에 투영할 때 분산이 큰 방향부터 서로 직교하도록 찾아내는 선형 차원 축소 방법입니다.",
  "summary": "여러 입력이 함께 움직이면 일부 방향만 남겨도 자료의 변화를 많이 보존할 수 있습니다. 새 축이 원래 변수 중 하나와 일치할 필요는 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "population-variance"
    },
    {
      "type": "prerequisite",
      "id": "features-and-labels"
    },
    {
      "type": "related",
      "id": "feature-standardization"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html",
      "title": "scikit-learn · Principal component analysis",
      "scope": "PCA의 입력 중심 이동과 직교하는 주성분 방향 및 기본 스케일링 여부",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "원래 열이 달리기 시간과 보폭인데 첫 주성분 하나만 남겼습니다. 둘 중 어느 한 열을 통째로 고른 것인가요?",
    "answer": "주성분은 원래 열들의 선형 결합일 수 있습니다. 두 측정에 적용한 계수와 전처리를 확인해야 새 축의 의미를 알 수 있습니다."
  }
}
---

두 온도계가 차례로 1도와 2도, 2도와 4도, 3도와 6도를 기록했습니다. 첫 측정값을 가로, 둘째를 세로에 놓으면 세 점이 한 직선 위에 놓입니다.

각 열의 평균 2와 4를 빼면 남는 점은 (-1, -2), (0, 0), (1, 2)입니다. 첫 주성분은 이 직선을 따라 뻗습니다. 선을 따라 어디에 있는지만 알면 두 센서의 편차를 복원할 수 있어 이 예에서는 축 하나로 충분합니다.

현실에서는 두 센서가 조금씩 다르게 움직여 직선에서 벗어난 부분을 잃을 수 있습니다. 어떤 차이가 사라지는지 복원한 값과 실제 측정을 비교합니다.

scikit-learn의 PCA는 기본적으로 열 평균은 빼지만 표준편차까지 맞춰 주지 않습니다. 센서마다 단위가 다르면 큰 숫자 범위를 가진 열이 방향을 좌우할 수 있습니다.
