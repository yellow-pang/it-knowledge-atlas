---
{
  "id": "cost-performance-index",
  "name": "원가성과지수",
  "aliases": [
    "CPI",
    "Cost Performance Index",
    "비용 성과 지수",
    "원가차이"
  ],
  "tags": [
    "실제원가",
    "원가 편차 CV",
    "비용 효율",
    "완료 시점 추정 원가"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "원가성과지수(CPI)는 완료한 작업의 예산에 해당하는 획득가치(EV)를 실제원가(AC)로 나누어 비용 효율을 나타낸 값입니다.",
  "summary": "예산상 400만 원어치 일을 끝내는 데 500만 원이 들면 CPI는 0.8입니다. 실제로 쓴 1원당 예산 기준 0.8원어치 일을 해낸 셈입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "earned-value-management"
    },
    {
      "type": "related",
      "id": "project-baseline"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "미국 에너지부 · DOE EVMS Gold Card, 1쪽",
      "url": "https://www.energy.gov/documents/doe-evms-gold-card-20190710pdf",
      "checked": "2026-12-12",
      "scope": "원가성과지수 CPI, 원가 편차 CV와 누적 CPI를 사용한 완료 시점 추정 원가 EAC 산식"
    },
    {
      "title": "NASA · EVM Tutorial",
      "url": "https://www.nasa.gov/ocfo/ppc-corner/evm/tutorial/",
      "checked": "2026-12-12",
      "scope": "실제원가와 완료 작업의 예산을 비교하는 의미"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "누적 EV는 600만 원, AC는 750만 원이고 전체 예산은 2,000만 원입니다. CPI와 CV를 구하고 같은 원가 효율이 계속될 때 총비용과 앞으로 더 들 비용을 구분해 보세요.",
    "answer": "CPI는 600÷750으로 0.8, CV는 600−750으로 −150만 원입니다. 예상 총비용은 2,000÷0.8로 2,500만 원입니다. 이미 쓴 750만 원을 빼면 추가로 1,750만 원이 필요할 것으로 예상합니다."
  }
}
---

자료 이전팀이 누적 500만 원을 썼습니다. 같은 시점에 인정된 작업의 획득가치는 400만 원입니다. 400을 500으로 나누면 CPI는 0.8이고 두 금액의 차이인 원가 편차(CV)는 400−500으로 −100만 원입니다.

실제원가가 양수일 때 CPI가 1보다 작으면 해낸 일에 배정한 예산보다 많이 썼다는 뜻입니다. 0.8이라는 값을 보고 예산을 20% 초과했다고 읽으면 분모를 혼동한 것입니다. 이 사례에서는 예산 400만 원보다 100만 원을 더 써 25% 초과했습니다.

전체 예산이 1,200만 원이고 앞으로도 같은 비용 효율이 유지된다고 가정하면 완료까지 드는 총비용은 1,200만 원을 0.8로 나눈 1,500만 원으로 예상합니다. 이 금액에는 이미 지출한 비용도 들어 있습니다.

초기에 한 번만 드는 장비 설치비 때문에 지수가 낮았다면 같은 효율이 계속된다는 가정은 약합니다. 남은 작업의 성격과 실제 비용 내역을 살핀 뒤 예상 비용을 조정합니다.
