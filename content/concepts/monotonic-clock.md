---
{
  "id": "monotonic-clock",
  "name": "단조 시계",
  "aliases": [
    "CLOCK_MONOTONIC",
    "Monotonic Clock"
  ],
  "tags": [
    "경과 시간",
    "시각 보정"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "단조 시계는 같은 기준에서 연속으로 읽을 때 값이 뒤로 가지 않는 시계입니다.",
  "summary": "달력 시각은 사용자나 시스템이 다시 맞출 수 있습니다. 작업 시간을 잴 때 단조 시계의 두 값을 빼면 갑작스러운 시각 변경의 영향을 피할 수 있습니다.",
  "relations": [
    {
      "id": "system-call",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · clock_gettime(2)",
      "url": "https://man7.org/linux/man-pages/man2/clock_gettime.2.html",
      "scope": "CLOCK_REALTIME의 시각 조정과 CLOCK_MONOTONIC의 연속성 및 점진적 보정",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "처리 시간 기록에 음수가 나왔는데 도중에 달력 시각을 뒤로 맞췄습니다. 날짜와 소요 시간을 어떻게 함께 남길까요?",
    "answer": "기록의 날짜는 실시간 시계에서 얻고, 소요 시간은 같은 기기의 단조 시계에서 읽은 종료 값과 시작 값의 차이로 남깁니다."
  }
}
---

보고서 생성을 오후 2시 정각에 시작했습니다. 작업 중 관리자가 시스템 시각을 1분 앞당겨 바꾸면 실제로 몇 초만 걸렸어도 기록상으로는 1분이 더 걸린 것처럼 보일 수 있습니다.

리눅스의 CLOCK_REALTIME은 달력 시각에 대응하므로 기록에 날짜를 붙일 때 유용합니다. 같은 기기 안에서 실행 시간을 구하려면 CLOCK_MONOTONIC으로 시작과 종료를 읽고 그 차이를 계산할 수 있습니다.

단조 시계도 주파수의 점진적 보정을 받을 수 있습니다. 연달아 읽은 값이 같을 수도 있고 리눅스에서는 시스템 절전으로 정지한 시간도 빠집니다. 두 기기의 단조 시곗값 자체를 비교해 사건의 선후를 정할 수는 없습니다.
