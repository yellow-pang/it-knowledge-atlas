---
{
  "id": "availability-zone",
  "name": "리전과 가용 영역",
  "aliases": [
    "Region",
    "Availability Zone",
    "AZ",
    "가용영역",
    "멀티 AZ"
  ],
  "tags": [
    "AWS",
    "장애 격리",
    "데이터 센터",
    "예비 용량"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "리전은 클라우드 자원을 제공하는 지리적 지역이고, 가용 영역은 한 리전 안에서 전원이나 네트워크 장애가 함께 번질 가능성을 줄이도록 나눈 구역입니다.",
  "summary": "같은 영역에 서버를 여러 대 두면 영역 전체가 멈출 때 함께 중단될 수 있습니다. 다른 영역에도 서버를 두고 남은 서버만으로 수요를 감당할 수 있는지 계산해 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "cloud-computing"
    },
    {
      "type": "related",
      "id": "network-throughput"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "AWS · Availability Zones",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html",
      "checked": "2026-12-12",
      "scope": "가용 영역을 구성하는 데이터 센터, 전원과 네트워크의 분리 및 영역 간 연결"
    },
    {
      "title": "AWS Well-Architected · REL11-BP05",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_withstand_component_failures_static_stability.html",
      "checked": "2026-12-12",
      "scope": "한 영역을 잃어도 기존 자원으로 부하를 감당하도록 용량을 미리 배치하는 예"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 리전의 가용 영역 세 곳에 초당 40건씩 처리할 서버를 한 대씩 두었습니다. 다른 병목이 없고 요청을 남은 서버에 균등하게 돌릴 수 있습니다. 한 영역이 멈춘 뒤 초당 90건을 처리하려면 남은 두 서버의 합산 용량이 얼마나 더 필요할까요?",
    "answer": "두 대의 합산 용량은 초당 80건이므로 초당 10건이 더 필요합니다. 세 영역에 나누어 두어도 장애 후의 처리 용량까지 확보되는 것은 아닙니다."
  }
}
---

한 도시의 문화 행사 예약 서비스를 클라우드에서 운영합니다. 서버 세 대를 모두 같은 건물에 두었다면 전원 설비 하나의 고장으로 세 대가 함께 멈출 수 있습니다.

AWS에서는 한 리전 안에 여러 가용 영역을 둡니다. 한 영역은 하나 이상의 데이터 센터로 구성됩니다. 서로 다른 영역은 전원이나 냉각 설비 등을 분리하면서도 빠른 전용망으로 연결합니다.

세 영역에 각각 초당 40건을 처리하는 서버를 한 대씩 둡니다. 서버 사이에 일을 고르게 나눌 수 있고 다른 병목이 없다면 전체 용량은 초당 120건입니다. 한 영역이 멈추면 두 대가 남아 초당 80건까지 처리합니다.

초당 90건이 들어온다면 영역을 나누었어도 용량이 모자랍니다. 한 영역이 멈추자마자 나머지 두 대로 90건을 받으려면 같은 성능의 서버 한 대당 초당 45건 이상을 처리하도록 미리 준비해야 합니다.

앱은 분산했지만 예약을 기록할 데이터베이스가 멈춘 영역에만 있었다면 어떻게 될까요? 남은 서버가 아무리 빨라도 예약을 확정할 수 없습니다. 한 요청이 거치는 자원마다 같은 장애의 영향을 받는지 살펴봐야 합니다.
