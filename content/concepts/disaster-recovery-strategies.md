---
{
  "id": "disaster-recovery-strategies",
  "name": "클라우드 재해 복구 전략",
  "aliases": [
    "Disaster Recovery",
    "DR",
    "Pilot Light",
    "Warm Standby",
    "Active-Active",
    "액티브 액티브"
  ],
  "tags": [
    "다중 리전",
    "백업 복원",
    "대기 환경",
    "장애 전환"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "클라우드 재해 복구 전략은 주 운영 환경을 쓸 수 없을 때 다른 환경에서 업무를 재개하도록 데이터와 실행 자원을 평소에 얼마나 준비할지 정하는 방법입니다.",
  "summary": "백업만 보관하는 경우와 작은 규모로나마 앱을 계속 실행하는 경우는 재해 후 남은 일이 다릅니다. 복구 목표를 기준으로 필요한 준비 비용과 전환 절차를 비교합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "recovery-objectives"
    },
    {
      "type": "related",
      "id": "availability-zone"
    },
    {
      "type": "related",
      "id": "data-replication"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "AWS Architecture Blog · Disaster Recovery Architecture on AWS, Part I",
      "url": "https://aws.amazon.com/blogs/architecture/disaster-recovery-dr-architecture-on-aws-part-i-strategies-for-recovery-in-the-cloud/",
      "checked": "2026-12-12",
      "scope": "Backup and restore, Pilot light, Warm standby, Multi-site active/active의 사전 준비와 전환 단계, 복제와 백업 병행 필요성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "복구 리전에 데이터베이스가 계속 변경을 복제받지만 앱 서버는 없습니다. 다른 설계에서는 작은 규모의 앱까지 실행해 시험 예약을 처리할 수 있습니다. AWS의 네 가지 복구 전략 중 두 설계에 각각 해당하는 것은 무엇이고, 주 리전 수요를 받기 전에 남은 일은 무엇일까요?",
    "answer": "첫째는 파일럿 라이트로 앱 서버 등을 배치해 서비스를 가동해야 합니다. 둘째는 웜 스탠바이로 이미 동작하지만 전체 수요에 맞게 용량을 늘려야 합니다. 둘 다 데이터 쓰기와 요청 경로를 복구 쪽으로 전환할 준비가 필요합니다."
  },
  "comparisonTable": {
    "caption": "복구 리전에 미리 준비하는 범위",
    "columns": [
      "전략",
      "평상시 준비",
      "전환 때 할 일의 예"
    ],
    "rows": [
      [
        "백업·복원",
        "백업 사본",
        "환경 구축과 복원"
      ],
      [
        "파일럿 라이트",
        "핵심 데이터 복제",
        "나머지 앱 가동"
      ],
      [
        "웜 스탠바이",
        "작은 규모의 서비스",
        "전체 수요만큼 증설"
      ],
      [
        "액티브·액티브",
        "여러 지역에서 운영",
        "정상 지역에 요청 재배분"
      ]
    ]
  }
}
---

한 지역의 예약 사이트 전체를 쓸 수 없게 됐습니다. 다른 리전으로 서비스를 옮기는 데 필요한 시간은 재해 전 그곳에 무엇을 준비했는지에 따라 달라집니다. AWS가 구분하는 네 가지 전략으로 비교해 봅니다.

백업·복원 방식은 미리 보관한 데이터를 가져와 복원하고 실행 환경을 마련합니다. 평소 켜 둘 자원은 적지만 백업을 옮기고 복원하는 데 걸리는 시간을 확인해야 합니다.

파일럿 라이트는 데이터 복제 등 핵심 부분을 계속 가동합니다. 예약 앱을 실행할 서버는 필요할 때 배치하므로 아직 예약을 받을 수 없습니다. 웜 스탠바이는 적은 수의 예약이라면 처리할 수 있게 앱까지 띄워 둡니다. 평소 수요를 모두 받으려면 용량을 더 늘려야 합니다.

여러 리전에서 동시에 실제 요청을 처리하는 방식은 액티브·액티브라고 합니다. 한 리전이 멈추면 그곳으로 가던 요청을 나머지 리전에 돌립니다. 남은 리전의 여유 용량과 같은 좌석에 대한 쓰기가 충돌할 때의 처리 규칙을 점검해야 합니다.

여러 사본에 변경을 빠르게 전달하면 실수로 지운 기록도 함께 사라질 수 있습니다. 여러 리전을 가동하더라도 이전 상태를 살릴 백업을 별도로 준비하고 복구 목표에 맞는지 훈련으로 확인합니다.
