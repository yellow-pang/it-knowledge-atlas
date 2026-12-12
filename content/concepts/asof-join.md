---
{
  "id": "asof-join",
  "name": "관측 시점에 맞는 최근 기록 결합",
  "aliases": [
    "As-of Join",
    "merge_asof"
  ],
  "tags": [
    "시계열",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "시점 기준 결합은 기준 시각마다 지정한 방향과 허용 범위에 따라 가장 가까운 기록 한 건을 찾아 연결하는 방법입니다.",
  "summary": "측정과 사건이 같은 순간에 기록되기는 어렵습니다. 사건 당시 알고 있던 정보만 쓰려면 과거 방향과 정보의 유효 시간을 명시합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "merge-cardinality"
    },
    {
      "type": "related",
      "id": "forward-fill-limit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.merge_asof.html",
      "title": "pandas · merge_asof",
      "scope": "merge_asof의 정렬 요건과 backward 및 tolerance와 by 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "할인율 변경과 주문이 같은 시각으로 남았습니다. 주문 직전에 이미 적용된 할인율만 써야 한다면 같은 시각을 어떻게 처리할까요?",
    "answer": "과거 방향에서 allow_exact_matches=False를 써 같은 시각을 빼고 더 이른 기록을 고릅니다. 실제 선후가 필요하면 더 정밀한 시각이나 순번을 수집합니다."
  }
}
---

기계에 경고가 발생한 시각은 10시 4분입니다. 온도 기록은 10시와 10시 5분에 있습니다. 단순히 시차가 짧은 쪽을 고르면 경고 발생 뒤에 잰 온도를 붙이게 됩니다.

두 표를 시간 키의 오름차순으로 정렬하고 pandas의 merge_asof에서 direction='backward'를 선택합니다. 같은 시각을 허용하는 기본 설정에서는 경고 시각과 같거나 앞선 측정 중 마지막 기록인 10시 것이 붙습니다.

측정한 지 3분까지만 유효하다면 tolerance를 3분으로 제한합니다. 10시 값은 이미 4분 전이라 대응값이 결측으로 남습니다.

기계가 여러 대라면 by에 기계 번호를 지정해 같은 기계의 측정만 고릅니다. 기계별로만 정렬한 결과가 전체 시간순을 어기지 않는지도 확인합니다.
