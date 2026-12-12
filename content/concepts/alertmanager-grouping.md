---
{
  "id": "alertmanager-grouping",
  "name": "Alertmanager 알림 묶기",
  "aliases": [
    "Alert Grouping",
    "경보 그룹화"
  ],
  "tags": [
    "알림 라우팅",
    "레이블"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Alertmanager의 그룹화는 선택한 레이블 값이 같은 여러 경보를 한 알림에 모아 전달하는 기능입니다.",
  "summary": "경보마다 개별 상태는 유지하면서 한 번에 파악할 수 있는 단위로 알림을 구성합니다. 어떤 항목을 묶음의 기준으로 삼을지는 대응 방식에 따라 달라집니다.",
  "relations": [
    {
      "id": "prometheus-alert-duration",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prometheus · Alertmanager",
      "url": "https://prometheus.io/docs/alerting/latest/alertmanager/",
      "scope": "Grouping에서 공통 레이블을 기준으로 여러 경보를 하나의 알림으로 전달하는 예",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "각 서비스의 담당 팀이 다른데 오류 이름만으로 묶어 알리고 있습니다. 어떤 레이블을 기준에 더할까요?",
    "answer": "서비스나 담당 팀을 식별하는 레이블을 추가합니다. 오류 종류가 같아도 대응 주체가 다르면 알림을 분리할 수 있습니다."
  }
}
---

한 지역의 데이터베이스 연결이 지연되면서 앱 서버 40대가 같은 종류의 경보를 냅니다. 전화기에 메시지 40개가 연달아 오면 어느 지역에서 어떤 현상이 시작된 것인지 확인하는 데 시간이 걸립니다.

지역과 경보 이름을 그룹 기준으로 삼고 개별 서버 이름은 상세 목록에 남겨 봅니다. 같은 시점에 모인 같은 지역의 연결 지연을 한 알림에서 읽을 수 있습니다. 다른 지역의 지연은 별도 묶음으로 남습니다.

기준에 서버 이름까지 넣으면 서버마다 그룹이 갈라집니다. 반대로 지역까지 빼면 서로 다른 담당 팀의 현상이 섞일 수 있습니다. 한 사람이 같은 조치로 확인할 수 있는 범위를 기준으로 그룹을 정하는 편이 유용합니다.
