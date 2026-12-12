---
{
  "id": "project-issue-management",
  "name": "프로젝트 이슈 관리",
  "aliases": [
    "Issue Management",
    "Issue Log",
    "이슈 대장",
    "현안 관리"
  ],
  "tags": [
    "허용 한도",
    "상위 보고",
    "조치 추적",
    "해결 확인"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "프로젝트 이슈 관리는 현재 드러난 문제를 평가하고 해결에 필요한 결정을 받아 조치 결과까지 추적하는 활동입니다.",
  "summary": "시험 장비가 늦어질 가능성과 납품 연기가 확정된 상황은 다르게 다룹니다. 팀이 감당할 일정을 넘어선다면 영향과 선택지를 정리해 결정권자에게 알려야 합니다.",
  "relations": [
    {
      "type": "compare",
      "id": "project-risk-management"
    },
    {
      "type": "related",
      "id": "project-governance"
    },
    {
      "type": "related",
      "id": "project-change-control"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "APM · Project management glossary",
      "url": "https://www.apm.org.uk/resources/glossary/",
      "checked": "2026-12-12",
      "scope": "APM에서 Issue로 다루는 위임 한도 위반 또는 임박한 문제와 Issue log의 기록 항목"
    },
    {
      "title": "APM · What is governance?",
      "url": "https://www.apm.org.uk/resources/what-is-project-management/what-is-governance/",
      "checked": "2026-12-12",
      "scope": "권한 한도와 상위 의사결정 경로"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "중요 시험이 이틀 늦어지는 것이 확정됐고 팀의 조정 권한은 하루입니다. 이 상황을 어떤 근거로 상위에 알리고 언제 조치가 끝났다고 판단할까요?",
    "answer": "확정된 지연이 위임 한도를 넘으므로 영향과 해결 대안을 정리해 결정권자에게 요청합니다. 이슈 대장에 결정과 담당자를 남기고 실제 시험 재개와 조정 일정의 충족 여부를 확인해 처리 상태를 갱신합니다."
  }
}
---

모바일 시험팀이 장비를 빌리기로 했습니다. 업체가 일정 변경 가능성을 알렸을 때에는 위험 등록부에 적고 다른 장비를 빌릴 수 있는지 알아봅니다.

이후 업체가 납품을 5일 미룬다고 통보했습니다. 다른 작업을 조정해도 시험 종료가 3일 늦어지고 팀이 조정할 수 있는 한도는 하루입니다. 영국 프로젝트관리협회(APM)는 이처럼 위임한 한도를 넘거나 곧 넘을 문제를 이슈로 다룹니다.

팀은 장비를 긴급 대여할 때의 추가 비용과 시험을 늦출 때의 영향을 비교해 사업 후원자에게 판단을 요청합니다. 이슈 대장에는 확인된 사실, 평가와 결정, 조치 담당자, 현재 상태를 남깁니다.

대여 승인을 받았어도 장비가 아직 오지 않았다면 문제가 해결됐다고 보기 어렵습니다. 실제 인수와 시험 재개를 확인하고, 이후에도 남은 일정 위험은 별도로 추적합니다.
