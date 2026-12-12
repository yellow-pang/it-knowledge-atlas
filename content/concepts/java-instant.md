---
{
  "id": "java-instant",
  "name": "Instant와 기준 시점의 단위",
  "aliases": [
    "Java Instant",
    "에포크 밀리초"
  ],
  "tags": [
    "Java",
    "시각 계산"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Instant는 자바에서 시간선 위의 특정 순간을 초와 초 안의 나노초 단위로 표현하는 타입입니다.",
  "summary": "숫자만 전달받았을 때는 기준 시점과 단위를 먼저 확인해야 같은 순간을 복원할 수 있습니다.",
  "relations": [
    {
      "id": "java-local-date",
      "type": "prerequisite"
    },
    {
      "id": "java-period",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.time.Instant",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Instant.html",
      "checked": "2026-12-12",
      "scope": "기준 시점 이후의 초와 나노초 및 밀리초 기반 시점 생성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "ofEpochSecond(2)와 같은 순간을 ofEpochMilli로 만들려면 몇을 전달해야 할까요?",
    "answer": "1초가 1000밀리초이므로 2000을 전달합니다."
  }
}
---

장비가 보낸 값 1500은 1970년 1월 1일 0시 UTC를 기준으로 지난 밀리초입니다. Instant.ofEpochMilli(1500)을 호출하면 기준보다 1초와 500밀리초 뒤의 시점입니다. 초 성분은 1, 나노초 성분은 500000000입니다.

같은 숫자를 Instant.ofEpochSecond(1500)에 주면 1500초, 곧 25분이 지난 시점이 됩니다. 두 호출 모두 유효한 시각을 만들어 주므로 예외가 없었다는 사실만으로 단위를 맞게 해석했다고 볼 수 없습니다.

Instant 하나에는 어느 지역의 달력으로 표시할지 들어 있지 않습니다. 자정 가까운 기록은 지역에 따라 날짜가 달라질 수 있으므로 날짜별로 묶을 때는 어떤 시간대를 기준으로 할지 정해야 합니다.
