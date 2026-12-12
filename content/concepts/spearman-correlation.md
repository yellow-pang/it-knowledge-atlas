---
{
  "id": "spearman-correlation",
  "name": "스피어만 순위상관계수",
  "aliases": [
    "Spearman Rank Correlation",
    "스피어만 상관계수"
  ],
  "tags": [
    "통계",
    "순위"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "스피어만 순위상관계수는 두 변수의 값을 각각 순위로 바꾼 뒤 그 순위끼리 피어슨 상관계수를 계산하는 지표입니다.",
  "summary": "값이 늘어나는 폭은 달라도 한쪽이 커질 때 다른 쪽이 꾸준히 커지거나 작아지는 관계를 살펴볼 수 있습니다. 실제 차이의 크기는 순위에 남지 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pearson-correlation"
    },
    {
      "type": "related",
      "id": "sql-window-ranking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.spearmanr.html",
      "title": "SciPy · spearmanr",
      "scope": "spearmanr이 측정하는 단조 관계와 상수 입력 조건",
      "checked": "2026-12-12"
    },
    {
      "url": "https://docs.python.org/3/library/statistics.html#statistics.covariance",
      "title": "Python statistics · covariance",
      "scope": "통계 모듈의 순위상관 계산",
      "checked": "2026-12-12"
    },
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.rankdata.html",
      "title": "SciPy · rankdata",
      "scope": "같은 값에 평균 순위를 주는 규칙",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 심사자가 점수는 전혀 다른 척도로 줬지만 작품 순서는 모두 같습니다. 동점이 없다면 순위상관은 무엇을 알려 주나요?",
    "answer": "스피어만 계수 1은 두 사람의 순서가 일치함을 뜻합니다. 점수 수준과 작품 사이에 매긴 차이까지 일치한다는 의미는 아닙니다."
  }
}
---

네 상품의 진열 순서를 점수 1, 2, 3, 4로 표현하고 판매량이 각각 1개, 4개, 9개, 16개였다고 합시다. 점수가 한 단계 높아질 때마다 판매량 증가분은 3개, 5개, 7개로 다릅니다.

작은 수부터 순위를 매기면 점수의 순위도 1, 2, 3, 4이고 판매량의 순위도 같습니다. 두 순위가 완전히 일치하므로 스피어만 계수는 1입니다.

마지막 상품의 판매량만 160개가 돼도 순서는 유지됩니다. 이 계수만 보고 한 단계 오를 때 판매량이 몇 개 늘어날지 예측할 수 없는 이유입니다.

같은 값이 여럿이면 해당 순위의 평균을 부여하는 방법을 쓸 수 있습니다. 한 열이 전부 같은 값이라면 순위도 변하지 않아 계수를 정할 수 없습니다.
