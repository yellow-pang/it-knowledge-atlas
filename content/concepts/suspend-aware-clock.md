---
{
  "id": "suspend-aware-clock",
  "name": "절전 시간을 포함하는 시계",
  "aliases": [
    "CLOCK_BOOTTIME",
    "Boot Time Clock"
  ],
  "tags": [
    "시스템 절전",
    "경과 시간"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "리눅스의 CLOCK_BOOTTIME은 시스템이 절전 상태로 멈춘 기간을 경과 시간에 포함하는 단조 시계입니다.",
  "summary": "노트북을 덮은 시간까지 약속한 대기 시간에 넣으려면 절전을 포함하는 기준이 필요합니다. 만료 시각을 계산하는 일과 기기를 깨우는 일은 별개입니다.",
  "relations": [
    {
      "id": "monotonic-clock",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · clock_gettime(2)",
      "url": "https://man7.org/linux/man-pages/man2/clock_gettime.2.html",
      "scope": "리눅스 CLOCK_BOOTTIME의 시스템 일시 정지 시간 포함과 CLOCK_MONOTONIC과의 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "작업이 다른 프로세스에 차례를 양보한 시간까지 제외하고 CPU 사용량만 재려 합니다. 절전을 제외하는 단조 시계면 충분할까요?",
    "answer": "다른 작업이 실행되는 동안에도 단조 시계는 계속 갑니다. 프로세스 CPU 시간처럼 실제 실행에 맞춘 기준이 필요합니다."
  }
}
---

동기화 앱은 마지막 확인 뒤 10분이 지나면 자료를 다시 받습니다. 3분 뒤 노트북이 절전에 들어가 20분 동안 멈췄다가 깨어났다면, 사용자는 이미 오래된 자료를 보고 있을 수 있습니다.

리눅스에서 두 시점을 CLOCK_MONOTONIC으로 비교하면 깨어 있던 약 3분이 지났습니다. CLOCK_BOOTTIME으로 비교하면 멈췄던 20분까지 약 23분이 지나 다시 확인할 때가 됐음을 알 수 있습니다.

이 시계를 읽도록 고쳤다고 해서 절전 중에 앱이 실행되지는 않습니다. 깨어나서 만료 여부를 판단할지 정해진 순간에 기기를 깨울지도 구분합니다. 재부팅을 넘기는 일정은 부팅마다 달라지는 기준값에만 의존할 수 없습니다.
