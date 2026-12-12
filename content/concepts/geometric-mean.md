---
{
  "id": "geometric-mean",
  "name": "기하평균",
  "aliases": [
    "Geometric Mean",
    "기하 평균"
  ],
  "tags": [
    "기술통계",
    "성장률"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "양수의 기하평균은 값들을 곱한 결과가 유지되도록 모두 같은 수로 바꿨을 때의 그 수입니다.",
  "summary": "성장 배율을 여러 번 연속해서 적용하면 매번 달라진 값에 다음 배율이 곱해집니다. 같은 기간에 같은 결과를 내는 일정한 배율을 기하평균으로 구할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "arithmetic-mean"
    },
    {
      "type": "compare",
      "id": "weighted-average"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gmean.html",
      "title": "SciPy · gmean",
      "scope": "gmean의 양수 입력에 대한 로그 평균과 지수 변환",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파일 크기가 첫 단계에서 두 배가 되고 다음 단계에서 절반이 됐습니다. 단계별로 고른 배율 하나를 두 번 적용하려면 얼마여야 하나요?",
    "answer": "전체 배율은 2와 0.5의 곱인 1입니다. 같은 양수 배율을 두 번 곱해 1이 되는 값은 1이므로 단계당 변화율은 0%입니다."
  }
}
---

앱의 월간 이용자가 100명에서 첫 달에 50% 늘고 다음 달에 50% 줄었습니다. 첫 달 말은 150명, 둘째 달 말은 75명입니다. 변화율 두 개를 더하면 0이지만 실제로는 처음보다 줄었습니다.

먼저 각 달의 변화율을 1.5배와 0.5배로 바꿉니다. 두 배율의 곱은 0.75입니다. 매달 같은 배율을 두 번 곱해 0.75가 되게 하려면 0.75의 제곱근인 약 0.866배가 필요합니다.

배율에서 1을 빼면 같은 결과를 만드는 월 변화율은 약 -13.4%입니다. 원래의 음수 변화율을 그대로 양수용 기하평균에 넣지 않도록 주의합니다.

두 기간의 길이가 다르면 한 단계가 어느 기간을 뜻하는지도 달라집니다. 월 단위로 비교하려면 전체 몇 달에 걸쳐 누적된 배율인지 확인합니다.
