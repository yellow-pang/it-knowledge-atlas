---
{
  "id": "project-change-control",
  "name": "프로젝트 변경 통제",
  "aliases": [
    "Change Control",
    "변경 요청 관리",
    "변경 통제 위원회",
    "CCB"
  ],
  "tags": [
    "변경 기록",
    "영향 분석",
    "승인·보류·반려",
    "범위 변경"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "프로젝트 변경 통제는 승인한 계획을 바꾸자는 요청을 기록하고 영향을 평가해, 권한이 있는 사람이 채택 여부를 결정하고 결과를 반영하는 절차입니다.",
  "summary": "엑셀 내려받기 버튼 하나를 추가해도 큰 파일 처리와 시험이 필요할 수 있습니다. 어느 일이 늘고 무엇이 밀릴지 따진 뒤 지금 반영할지, 미룰지, 거절할지를 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "project-baseline"
    },
    {
      "type": "related",
      "id": "project-governance"
    },
    {
      "type": "related",
      "id": "requirements-traceability"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "APM · What is change control?",
      "url": "https://www.apm.org.uk/resources/what-is-project-management/what-is-change-control/",
      "checked": "2026-12-12",
      "scope": "변경 요청의 기록, 평가, 권고와 승인·반려·보류, 승인 후 계획 갱신"
    },
    {
      "title": "APM · What is governance?",
      "url": "https://www.apm.org.uk/resources/what-is-project-management/what-is-governance/",
      "checked": "2026-12-12",
      "scope": "위임 범위를 넘는 변경 안건의 의사결정 경로"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "출시 이틀 전 새 통계 기능을 요청받았습니다. 구현과 시험에 연이어 나흘이 필요하고 다른 일을 뺄 수 없습니다. 공개일 변경은 운영위원회만 승인합니다. 무엇을 평가하고 언제 계획을 바꿀까요?",
    "answer": "요청 목적을 기록하고 이번에 넣을 때 최소 이틀 지연되는 영향과 다음 판으로 넘길 때의 불편을 비교해 위원회에 올립니다. 변경을 승인하면 일정·범위와 시험 계획을 갱신하고 보류나 반려도 이유와 함께 기록합니다."
  }
}
---

정산 화면 개편을 마치기 일주일 전에 지점별 파일 내보내기 요청이 왔습니다. 담당자는 요청한 사람, 해결하려는 불편, 필요한 날짜를 기록하고 기존에 약속한 범위와 대조합니다.

개발에는 하루가 걸리지만 대용량 자료 시험과 안내서 수정에 이틀이 더 필요합니다. 사흘을 확보하려면 예정한 다른 작업을 미루거나 공개일을 바꿔야 합니다. 팀은 수작업 시간을 얼마나 줄일 수 있을지도 함께 추정합니다.

공개일 변경 권한이 있는 책임자에게 이번 반영과 다음 판 반영을 비교해 보고합니다. 판단에 필요한 이용량 자료가 없다면 보류하고 자료를 받을 날짜와 다시 검토할 사람을 정합니다.

승인하면 범위와 일정의 해당 부분, 시험 항목을 바꾸고 관련 팀에 알립니다. 요청을 접수한 순간 약속한 납기를 고쳐 버리면 승인 전에도 변경이 확정된 것처럼 전달될 수 있습니다.
