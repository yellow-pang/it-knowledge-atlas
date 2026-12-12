---
{
  "id": "risk-register",
  "name": "위험 등록부",
  "aliases": [
    "Risk Register",
    "Risk Log",
    "리스크 등록부",
    "위험 대장"
  ],
  "tags": [
    "위험 소유자",
    "대응 계획",
    "재평가",
    "조기 징후"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "위험 등록부는 사업에서 예상하는 불확실한 사건과 그 영향, 대응 계획, 맡은 사람을 기록하고 갱신하는 목록입니다.",
  "summary": "“이관 위험 있음”만 적혀 있으면 언제 무엇을 할지 알기 어렵습니다. 처리 속도가 얼마보다 낮으면 누가 어떤 조치를 검토할지 정해 두면 다음 시험에서 판단할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "project-risk-management"
    },
    {
      "type": "related",
      "id": "project-baseline"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "APM · What is risk management?",
      "url": "https://www.apm.org.uk/resources/what-is-project-management/what-is-risk-management/",
      "checked": "2026-12-12",
      "scope": "위험 사건과 분석 결과, 계획한 대응, 담당자 기록과 새로운 정보에 따른 갱신"
    },
    {
      "title": "APM · Project management glossary",
      "url": "https://www.apm.org.uk/resources/glossary/",
      "checked": "2026-12-12",
      "scope": "Risk owner, Risk register, Risk response planning의 의미"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "자료 90만 건을 5시간 안에 옮겨야 하며 복사 전 준비와 복사 후 검증에 합쳐 2시간이 듭니다. 일정한 복사 속도를 가정할 때 등록부에 남길 속도 기준, 확인 담당자, 대응 예를 말해 보세요.",
    "answer": "복사 시간은 3시간이므로 시간당 30만 건이 필요합니다. 이관 책임자가 모의 시험에서 이를 확인하고, 미달하면 일부 자료를 미리 복사할 수 있는지 검토한 뒤 재시험 일정과 결과를 기록합니다."
  }
}
---

이관팀은 서비스 중단을 4시간으로 제한하고 자료 120만 건을 옮길 계획입니다. 속도가 예상보다 낮으면 정해진 시간 안에 끝내지 못할 수 있습니다. 등록부에 원인과 우려하는 사건, 영향을 구분해 적습니다.

준비와 검증에 한 시간이 든다면 실제 복사 시간은 3시간입니다. 속도가 일정하다고 볼 때 시간당 40만 건은 처리해야 합니다. 복사에 4시간을 전부 쓸 수 있다고 보고 30만 건이면 충분하다고 계산하면 위험을 놓칩니다.

이관 책임자가 다음 모의 시험에서 속도와 검증 시간을 확인합니다. 시간당 40만 건에 못 미치면 일부 자료를 사전에 옮기는 방안을 검토하고 담당자와 다음 확인일을 기록합니다.

모의 시험 속도가 기준을 넘더라도 실제 자료량이 늘거나 검증 절차가 달라지면 필요한 속도도 달라집니다. 처음 적은 등급을 유지하기 전에 새 조건으로 영향과 대응을 다시 계산합니다.
