---
{
  "id": "recovery-objectives",
  "name": "복구 시간 목표와 복구 시점 목표",
  "aliases": [
    "RTO",
    "RPO",
    "Recovery Time Objective",
    "Recovery Point Objective",
    "목표 복구 시간",
    "목표 복구 시점"
  ],
  "tags": [
    "재해 복구",
    "중단 시간",
    "데이터 손실"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "복구 시간 목표(RTO)는 서비스 중단 후 허용할 수 있는 최대 복구 시간이고, 복구 시점 목표(RPO)는 중단 시점에서 거슬러 올라가 허용할 수 있는 데이터 손실의 최대 시간 폭입니다.",
  "summary": "오후 2시에 서비스가 멈추면 그 뒤 몇 분 안에 다시 열어야 하는지와 그 전 몇 분까지의 기록을 잃어도 되는지를 따로 정합니다. 한 목표를 달성해도 다른 목표는 놓칠 수 있습니다.",
  "relations": [
    {
      "type": "related",
      "id": "data-replication"
    },
    {
      "type": "related",
      "id": "high-availability"
    },
    {
      "type": "related",
      "id": "object-versioning"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "AWS Architecture Blog · Disaster Recovery Architecture on AWS, Part I",
      "url": "https://aws.amazon.com/blogs/architecture/disaster-recovery-dr-architecture-on-aws-part-i-strategies-for-recovery-in-the-cloud/",
      "checked": "2026-12-12",
      "scope": "Recovery objectives의 RTO·RPO 정의와 그림 1의 중단 전후 시간축"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서비스가 14시에 멈춰 14시 18분에 정상화됐습니다. 남은 데이터는 13시 52분까지입니다. RTO는 20분, RPO는 5분이라면 두 목표를 각각 달성했나요? 각 기준과의 차이도 구해 보세요.",
    "answer": "중단 시간은 18분이므로 RTO 20분보다 2분 빨리 복구했습니다. 데이터 손실 구간은 중단 전 8분이므로 RPO 5분을 3분 초과했습니다."
  },
  "comparisonTable": {
    "caption": "10시 중단을 기준으로 두 목표 읽기",
    "columns": [
      "기준",
      "목표",
      "확인하는 시각"
    ],
    "rows": [
      [
        "RTO",
        "30분",
        "10시 30분까지 재개"
      ],
      [
        "RPO",
        "5분",
        "9시 55분 기록까지 보전"
      ]
    ]
  }
}
---

10시에 공연 예약 사이트가 멈췄습니다. 운영팀은 30분 안에 예약을 다시 받을 수 있어야 하고, 중단 직전의 기록은 최대 5분 분량까지만 잃어도 된다고 정했습니다.

중단 뒤를 보겠습니다. 복구 시간 목표(RTO)가 30분이므로 늦어도 10시 30분에는 예약할 수 있어야 합니다. 서버를 켠 시각이 아니라 사용자가 정상적으로 예약할 수 있는 시각까지 잽니다.

이번에는 중단 전을 봅니다. 복구 시점 목표(RPO)가 5분이면 최소한 9시 55분까지의 기록은 살려야 합니다. 5분이라는 기준으로 실제 잃은 예약 건수까지 알 수는 없습니다.

10시 20분에 다시 열었지만 9시 50분까지의 기록만 살렸다면 중단은 20분, 데이터가 빠질 수 있는 구간은 10분입니다. 시간 목표는 지켰지만 시점 목표는 놓쳤습니다.

반대로 10시 40분에 복구하면서 중단 직전까지의 기록을 모두 살렸다면 데이터 손실은 없어도 30분 내 재개라는 목표를 지키지 못했습니다. 복구 훈련에서는 업무 재개 시각과 복원된 기록의 마지막 시각을 각각 남깁니다.
