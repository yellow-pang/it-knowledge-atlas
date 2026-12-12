---
{
  "id": "exact-binomial-test",
  "name": "정확 이항검정",
  "aliases": [
    "Exact Binomial Test",
    "이항 검정"
  ],
  "tags": [
    "통계",
    "가설 검정"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "정확 이항검정은 성공 확률이 일정한 독립 시행에서 관측한 성공 횟수가 가정한 확률과 얼마나 양립하는지 이항분포로 평가하는 방법입니다.",
  "summary": "같은 횟수를 보더라도 성공률이 더 큰지만 묻는지 양쪽으로 달라지는지 묻는지에 따라 계산이 달라집니다. 결과를 보기 전에 비교 방향을 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "conditional-probability"
    },
    {
      "type": "related",
      "id": "ab-test"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.binomtest.html",
      "title": "SciPy · binomtest",
      "scope": "binomtest의 성공 횟수와 기준 확률 및 단측 대립가설에 따른 유의확률",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "결함률이 기준보다 낮아졌는지 보려고 결함이 발생한 횟수를 셌습니다. 어느 방향의 확률을 더해야 할까요?",
    "answer": "결함 발생을 세었으므로 기준 확률 아래에서 관측 횟수 이하가 나올 확률을 봅니다. 정상 제품을 세었다면 비교 방향도 반대가 됩니다."
  }
}
---

화면 두 개를 나란히 보여 주고 열 사람이 독립적으로 한 화면씩 선택했습니다. 새 화면의 선택 확률이 절반보다 높다는 가설을 미리 정했고 여덟 사람이 새 화면을 골랐습니다.

선택 확률이 정확히 절반이라고 가정하면 열 번 중 여덟 번 이상 선택될 확률을 구합니다. 여덟 번, 아홉 번, 열 번이 되는 경우는 각각 45가지, 10가지, 1가지입니다. 전체 1,024가지 중 56가지라 약 0.0547입니다.

유의수준을 0.05로 정했다면 이 결과만으로 기준 가설을 기각하지 못합니다. 두 화면이 실제로 같은 비율로 선택된다는 사실이 입증된 것은 아닙니다.

한 사람이 여러 번 투표했거나 앞사람의 선택이 뒤에 영향을 미쳤다면 독립 시행이라는 가정을 다시 검토합니다. 단순 투표 수와 독립된 의견 수가 달라질 수 있습니다.
