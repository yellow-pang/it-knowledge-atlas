---
{
  "id": "data-range-width",
  "name": "최댓값과 최솟값의 차이인 범위",
  "aliases": [
    "Statistical Range",
    "Peak to Peak"
  ],
  "tags": [
    "기술통계",
    "산포"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "통계에서 범위는 자료의 최댓값에서 최솟값을 빼서 관측된 양 끝이 얼마나 떨어졌는지 나타내는 수치입니다.",
  "summary": "전체 관측이 걸쳐 있는 폭을 빠르게 볼 수 있지만 두 끝 사이에 자료가 어떻게 몰려 있는지는 알기 어렵습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "median-value"
    },
    {
      "type": "related",
      "id": "statistical-outlier"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://numpy.org/doc/stable/reference/generated/numpy.ptp.html",
      "title": "NumPy · ptp",
      "scope": "ptp의 최댓값과 최솟값 차이 및 부호 있는 정수 자료형의 한계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "어제와 오늘의 기온 범위가 모두 8도입니다. 두 날의 최고 기온이 같다는 뜻일까요?",
    "answer": "아닙니다. 2도에서 10도까지와 12도에서 20도까지는 범위가 같지만 높이가 다릅니다. 최솟값이나 최댓값을 함께 비교해야 합니다."
  }
}
---

냉장고 A의 기록은 2도, 2도, 2도, 8도이고 B는 2도, 4도, 6도, 8도입니다. 두 기록 모두 가장 높은 8도에서 가장 낮은 2도를 빼면 범위는 6도입니다.

A는 같은 온도에 세 번 머물렀고 B는 서로 다른 온도를 고르게 기록했습니다. 범위는 양 끝 두 값만 사용하므로 이런 차이를 드러내지 못합니다. 센서 오류로 A에 80도가 한 번 들어오면 범위가 바로 78도로 커집니다.

계산할 때 저장 자료형의 한계도 살펴봅니다. 부호가 있는 8비트 정수에는 -100과 100을 각각 저장할 수 있지만 둘의 차이 200은 담을 수 없습니다.

NumPy의 ptp는 입력 자료형을 유지하므로 이렇게 큰 차이가 예상되면 계산 전에 더 넓은 정수형으로 바꿉니다. 결과가 음수로 보이면 변환 순서도 점검합니다.
