---
{
  "id": "interquartile-range",
  "name": "사분위범위",
  "aliases": [
    "Interquartile Range",
    "IQR"
  ],
  "tags": [
    "기술통계",
    "산포"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "사분위범위는 75백분위수에서 25백분위수를 빼서 자료의 가운데 절반이 차지하는 폭을 요약한 값입니다.",
  "summary": "아주 큰 값 한두 개에 덜 흔들리는 폭을 구할 때 유용합니다. 양 끝을 자세히 보고 싶을 때는 극단값이나 상위 분위수를 함께 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sample-quantile"
    },
    {
      "type": "compare",
      "id": "data-range-width"
    },
    {
      "type": "related",
      "id": "statistical-outlier"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.iqr.html",
      "title": "SciPy · iqr",
      "scope": "기본 25백분위수와 75백분위수 차이로 산포를 계산하는 iqr",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "실행 시간이 2초, 2초, 2초, 2초, 15초인 표본에서 사분위범위가 0초입니다. 모든 실행 시간이 같았을까요?",
    "answer": "두 사분위수가 모두 2초라 차이는 0초입니다. 가장 긴 15초는 여전히 존재하므로 기록 전체가 같았다고 볼 수 없습니다."
  }
}
---

다섯 지역의 택배 소요 시간이 1일, 2일, 3일, 5일, 21일입니다. 기본 선형 분위수를 쓰면 아래 사분위수는 2일, 위 사분위수는 5일입니다. 두 값의 차이인 사분위범위는 3일입니다.

가장 긴 기록을 21일에서 51일로 고쳐도 가운데 위치들은 그대로라 사분위범위는 유지됩니다. 반면 최솟값과 최댓값의 차이는 20일에서 50일로 커집니다.

사분위범위가 3일이라고 해서 배송이 3일 만에 끝난다는 뜻은 아닙니다. 모두 10일씩 더 걸려도 두 사분위수가 함께 10일 늘어 차이는 3일입니다.

일반적인 수준을 설명하려면 중앙값과 함께 제시합니다. 배송 지연 민원을 조사할 때는 사분위범위에 잘 드러나지 않는 오래 걸린 기록도 별도로 확인해야 합니다.
