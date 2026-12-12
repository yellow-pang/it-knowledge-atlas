---
{
  "id": "alertmanager-inhibition",
  "name": "Alertmanager 알림 억제와 일시 중지",
  "aliases": [
    "Inhibition",
    "Silence"
  ],
  "tags": [
    "연관 경보",
    "점검 일정"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Alertmanager는 다른 경보가 발생한 조건에 따라 일부 알림을 억제하거나 일치하는 알림을 정해진 기간 동안 잠시 멈출 수 있습니다.",
  "summary": "상위 장애에 따라 발생하는 알림을 줄일 때와 정기 점검처럼 미리 기간을 정할 수 있을 때 쓰는 방법이 다릅니다. 둘 다 원래 상태를 복구하지는 않습니다.",
  "relations": [
    {
      "id": "alertmanager-grouping",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prometheus · Alertmanager",
      "url": "https://prometheus.io/docs/alerting/latest/alertmanager/",
      "scope": "Inhibition의 다른 경보에 따른 통지 억제와 Silence의 매처 및 지정 시간 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "다음 주 한 시간 동안 특정 지역만 계획 점검을 합니다. 상위 장애 경보가 없어도 적용할 수 있는 방법은 무엇일까요?",
    "answer": "해당 지역과 점검 대상의 레이블을 정확히 지정해 정해진 시간 동안 Silence를 설정합니다."
  }
}
---

한 지점의 연결이 완전히 끊기면 그 지점에 속한 모든 서버에서 응답 없음 경보가 발생할 수 있습니다. 당직자는 먼저 지점 연결을 확인해야 하므로 서버별 메시지를 전부 받을 필요가 없습니다.

억제 규칙에서는 지점 연결 장애 경보가 있는 동안 같은 지점의 개별 서버 알림을 막도록 정합니다. 두 경보에서 지점 레이블 값이 같아야 한다는 조건이 빠지면 다른 지역의 독립적인 장애까지 조용해질 수 있습니다.

예정된 데이터베이스 점검이라면 대상 레이블과 시작·종료 시각을 지정해 일시 중지를 설정할 수 있습니다. 점검 종료 후에도 경보가 계속되는지 확인해야 합니다. 메시지가 줄었다고 해서 고장 자체가 해결됐다는 증거는 아닙니다.
