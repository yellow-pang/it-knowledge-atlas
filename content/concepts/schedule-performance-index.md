---
{
  "id": "schedule-performance-index",
  "name": "일정성과지수",
  "aliases": [
    "SPI",
    "Schedule Performance Index",
    "일정 성과 지수",
    "일정차이"
  ],
  "tags": [
    "획득가치",
    "계획가치",
    "일정 편차 SV",
    "진척도"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "일정성과지수(SPI)는 기준 시점까지 얻은 획득가치(EV)를 같은 시점까지의 계획가치(PV)로 나눈 비율입니다.",
  "summary": "예산 기준으로 1,000만 원어치를 끝낼 계획인데 800만 원어치를 마쳤다면 SPI는 0.8입니다. 이 비율만으로 납품일이 며칠 밀릴지 알 수는 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "earned-value-management"
    },
    {
      "type": "related",
      "id": "critical-path"
    },
    {
      "type": "compare",
      "id": "cost-performance-index"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "미국 에너지부 · DOE EVMS Gold Card, 1쪽",
      "url": "https://www.energy.gov/documents/doe-evms-gold-card-20190710pdf",
      "checked": "2026-12-12",
      "scope": "SPI와 일정 편차 SV의 산식"
    },
    {
      "title": "NASA · EVM Tutorial",
      "url": "https://www.nasa.gov/ocfo/ppc-corner/evm/tutorial/",
      "checked": "2026-12-12",
      "scope": "예산 단위의 일정 편차와 계획 대비 완료 작업량의 해석"
    },
    {
      "title": "APM · Project management glossary",
      "url": "https://www.apm.org.uk/resources/glossary/",
      "checked": "2026-12-12",
      "scope": "Critical path에 따라 전체 기간이 결정되는 원리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "계획가치 600만 원, 획득가치 450만 원인 시점의 SPI와 SV를 계산하세요. 전체 계획 기간이 20일이면 5일 지연이라고 결론 내려도 될까요?",
    "answer": "SPI는 450÷600으로 0.75이고 SV는 450−600으로 −150만 원입니다. 예산 기준 진척의 부족분을 달력 일수로 바꿀 수는 없습니다. 남은 작업의 기간, 선후 관계와 여유 시간을 확인해야 합니다."
  }
}
---

이번 달 말까지 계획한 작업의 예산은 1,000만 원입니다. 실제로 끝낸 작업에 배정된 예산은 800만 원입니다. 두 금액을 같은 시점과 범위로 맞춘 뒤 800을 1,000으로 나누면 0.8입니다.

계획가치가 양수일 때 SPI가 1보다 작으면 예산으로 환산한 진척이 계획에 못 미칩니다. 같은 차이를 금액으로 표현하는 일정 편차(SV)는 EV에서 PV를 뺀 값으로 여기서는 −200만 원입니다.

미완료 작업이 공개일에 영향을 주지 않는 안내문 정리일 수도 있고, 후속 시험을 가로막는 자료 이관일 수도 있습니다. 두 작업의 예산이 같아도 실제 출시일에 미치는 영향은 다릅니다. 어느 작업이 남았는지 일정표에서 확인합니다.

당초 기한을 넘긴 뒤 모든 작업을 끝내면 누적 EV와 PV는 같은 총예산에 도달할 수 있습니다. 최종 SPI가 1이어도 제때 끝냈다고 단정하지 않고 실제 완료일을 기준일과 대조합니다.
