---
{
  "id": "earned-value-management",
  "name": "획득가치 관리",
  "aliases": [
    "EVM",
    "Earned Value Management",
    "기성고 관리",
    "성과가치 관리"
  ],
  "tags": [
    "계획가치 PV",
    "획득가치 EV",
    "실제원가 AC",
    "성과 측정 기준선"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "획득가치 관리(EVM)는 계획한 일과 실제 해낸 일을 같은 예산 기준으로 환산하고 실제 비용과 비교해 일정과 원가를 함께 살피는 방법입니다.",
  "summary": "오늘까지 500만 원어치 일을 계획하고 450만 원을 썼습니다. 해낸 일이 예산 기준으로 300만 원어치라면 지출이 계획보다 적어도 원가를 절약했다고 보기 어렵습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "project-baseline"
    },
    {
      "type": "related",
      "id": "work-breakdown-structure"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NASA · EVM Tutorial",
      "url": "https://www.nasa.gov/ocfo/ppc-corner/evm/tutorial/",
      "checked": "2026-12-12",
      "scope": "계획한 작업과 완료한 작업을 공통 예산 기준으로 측정하고 실제 지출과 대조하는 원리"
    },
    {
      "title": "미국 에너지부 · DOE EVMS Gold Card, 1쪽",
      "url": "https://www.energy.gov/documents/doe-evms-gold-card-20190710pdf",
      "checked": "2026-12-12",
      "scope": "PV, EV, AC 및 누적 실적의 기호와 의미"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "검사를 통과해야만 각 작업의 예산을 실적으로 인정합니다. 오늘까지 예산 200만 원인 A와 300만 원인 B를 끝낼 계획이었으나 B만 통과했고 총 350만 원을 썼습니다. PV, EV, AC와 원가 상태를 설명해 보세요.",
    "answer": "PV는 두 작업의 예산 합계 500만 원, EV는 통과한 B의 예산 300만 원, AC는 실제 지출 350만 원입니다. 지출이 PV보다 작아도 해낸 일에 배정한 예산보다 50만 원 더 들었습니다."
  },
  "comparisonTable": {
    "caption": "같은 시점의 세 금액",
    "columns": [
      "항목",
      "기준",
      "예시"
    ],
    "rows": [
      [
        "PV",
        "계획한 일의 예산",
        "500만 원"
      ],
      [
        "EV",
        "해낸 일의 예산",
        "300만 원"
      ],
      [
        "AC",
        "실제 든 비용",
        "450만 원"
      ]
    ]
  }
}
---

자료 변환 작업에서 검사를 통과한 파일 묶음 하나에 예산 100만 원을 배정했습니다. 이 사례에서는 검사를 통과했을 때만 해당 묶음의 실적으로 인정합니다. 오늘까지 다섯 묶음을 마칠 계획입니다.

계획한 다섯 묶음에 배정한 금액 500만 원이 계획가치(PV)입니다. 검사에 통과한 세 묶음에 배정한 금액 300만 원은 획득가치(EV)입니다. 실제로 들어간 인건비와 장비비 450만 원은 실제원가(AC)입니다.

EV를 PV와 비교하면 계획보다 두 묶음 뒤처졌습니다. EV를 AC와 비교하면 해낸 일의 예산보다 150만 원을 더 썼습니다. 지출액만 보고 판단할 때 가려졌던 두 문제가 보입니다.

묶음마다 배정한 예산이 다르면 완료한 개수만으로 EV를 계산할 수 없습니다. 또한 여기서 말하는 가치는 작업에 배정한 예산입니다. 사용자가 제품에서 얻는 편익은 따로 확인해야 합니다.
