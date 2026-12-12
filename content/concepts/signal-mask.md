---
{
  "id": "signal-mask",
  "name": "시그널 마스크와 보류",
  "aliases": [
    "Signal Mask",
    "Pending Signal"
  ],
  "tags": [
    "전달 지연",
    "스레드별 차단"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "시그널 마스크는 스레드가 일시적으로 전달받지 않도록 막아 둔 시그널의 집합입니다.",
  "summary": "처리를 잠시 미루고 싶은 경우에는 전달 자체를 무시하는 설정과 구분해야 합니다. 차단한 동안 발생한 시그널이 나중에 전달을 기다리는 상태로 남을 수 있습니다.",
  "relations": [
    {
      "id": "signal-disposition",
      "type": "prerequisite"
    },
    {
      "id": "thread",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · signal(7)",
      "url": "https://man7.org/linux/man-pages/man7/signal.7.html",
      "scope": "스레드 단위 마스크와 전달 대기 상태",
      "checked": "2026-12-12"
    },
    {
      "title": "Linux man-pages · sigprocmask(2)",
      "url": "https://man7.org/linux/man-pages/man2/sigprocmask.2.html",
      "scope": "차단과 차단 해제의 의미",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "작업 스레드 A만 알림을 차단했고 같은 프로세스의 B는 허용합니다. 프로세스 전체로 보낸 알림이 반드시 A의 차단 해제까지 보류될까요?",
    "answer": "그렇지 않습니다. B가 전달받을 수 있기 때문입니다. 스레드별 마스크와 프로세스 공통의 처리 방침은 서로 다릅니다."
  }
}
---

단일 스레드 표시 프로그램이 화면 배치를 바꾸는 짧은 구간에서 크기 변경 알림을 차단했습니다. 이 알림에 처리기가 등록돼 있고 배치 작업 중 사용자가 창 크기를 바꿨다고 합시다.

알림은 발생했지만 처리기가 곧바로 실행되지는 않습니다. 시그널은 보류 상태에 있다가 차단을 해제하면 전달될 수 있습니다. 뒤늦게 실행될 처리기는 그때의 상태를 기준으로 판단해야 합니다.

스레드가 여러 개라면 마스크가 각각 다를 수 있습니다. 한 스레드만 차단한 상태에서는 프로세스 전체로 보낸 알림을 다른 스레드가 받을 수도 있습니다. 차단 효과를 설명하려면 발송 대상과 각 스레드의 설정을 함께 알아야 합니다.
