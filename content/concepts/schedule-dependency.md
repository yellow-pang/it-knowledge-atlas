---
{
  "id": "schedule-dependency",
  "name": "작업 간 의존 관계",
  "aliases": [
    "Schedule Dependency",
    "선후행 관계",
    "Finish-to-Start",
    "FS 관계"
  ],
  "tags": [
    "선행 작업",
    "후행 작업",
    "종료 후 시작",
    "대기 시간"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "일정에서 작업 간 의존 관계는 한 작업의 시작이나 종료가 다른 작업의 시작이나 종료에 어떤 제약을 받는지 나타냅니다.",
  "summary": "자료를 변환하려면 추출된 파일이 먼저 필요합니다. 추출 뒤 검증 대기 시간도 필요하다면 추출이 끝나자마자 변환을 시작할 수는 없습니다.",
  "relations": [
    {
      "type": "related",
      "id": "topological-sort"
    },
    {
      "type": "related",
      "id": "work-breakdown-structure"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "APM · Project management glossary",
      "url": "https://www.apm.org.uk/resources/glossary/",
      "checked": "2026-12-12",
      "scope": "Finish-to-start, Finish-to-start lag, Forward pass, Effort와 Duration의 의미"
    },
    {
      "title": "APM · What is scheduling in project management?",
      "url": "https://www.apm.org.uk/resources/what-is-project-management/what-is-scheduling-in-project-management/",
      "checked": "2026-12-12",
      "scope": "작업 기간과 범위를 바탕으로 시작·종료 시점을 계획하는 과정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "오전 10시에 시작한 추출은 2시간 뒤 끝나고 파일 전달에 30분이 걸립니다. 변환기가 오후 1시에 준비됩니다. 두 조건이 필요하고 변환에 90분이 걸리면 가장 이른 시작과 종료 시각은 언제인가요?",
    "answer": "파일은 낮 12시 30분, 변환기는 오후 1시에 준비됩니다. 더 늦은 오후 1시에 시작하며 중단이 없다면 오후 2시 30분에 끝납니다."
  }
}
---

전체 파일을 한 번에 받아 처리하는 이관 작업을 생각해 봅시다. 자료 추출에 2시간, 변환에 3시간이 걸립니다. 추출을 끝내야 변환을 시작할 수 있는 조건을 종료 후 시작 관계라고 부릅니다.

오전 9시에 추출을 시작하면 11시에 끝납니다. 파일 전달까지 한 시간을 더 기다려야 한다면 변환을 시작할 수 있는 가장 이른 시각은 낮 12시입니다. 바로 시작하면 오후 3시에 마칩니다.

변환 프로그램을 준비하는 작업도 오전 9시에 시작해 오후 1시에 끝납니다. 이 준비까지 마쳐야 변환할 수 있다면 두 조건을 모두 만족하는 오후 1시까지 기다려야 합니다. 완료 시각도 오후 4시로 바뀝니다.

한 시간의 전달 대기는 사람이 한 시간 일해야 한다는 뜻과 다릅니다. 일정의 경과 시간과 사람이 실제로 투입한 시간을 구분해야 필요한 인력을 중복해서 배정하지 않습니다.
