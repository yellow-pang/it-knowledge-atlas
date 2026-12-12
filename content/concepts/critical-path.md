---
{
  "id": "critical-path",
  "name": "주공정 경로",
  "aliases": [
    "Critical Path",
    "임계 경로",
    "주경로",
    "CPM",
    "Critical Path Method"
  ],
  "tags": [
    "일정 단축",
    "병렬 작업",
    "선행 관계",
    "최장 경로"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "주공정 경로는 연결된 작업의 기간을 합했을 때 프로젝트 완료까지 걸리는 시간을 결정하는 경로입니다.",
  "summary": "두 갈래의 준비가 모두 끝나야 시험을 시작한다면 늦게 끝나는 갈래가 전체 일정을 좌우합니다. 빠른 갈래의 작업을 더 줄여도 시험을 앞당기지 못할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "schedule-dependency"
    },
    {
      "type": "related",
      "id": "graph"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "APM · Project management glossary",
      "url": "https://www.apm.org.uk/resources/glossary/",
      "checked": "2026-12-12",
      "scope": "Critical path, Critical path analysis, Critical path method, Duration compression의 개념"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "준비 1일 뒤 독립적인 A 6일과 B 4일을 동시에 시작합니다. 둘 다 끝나면 검사 2일이 필요합니다. 추가 대기가 없을 때 원래 기간과 A를 3일 줄인 뒤의 기간을 계산하고 이유를 설명해 보세요.",
    "answer": "처음에는 1＋6＋2로 9일입니다. 단축 뒤 A는 3일이므로 4일인 B가 검사의 시작을 결정합니다. 전체는 1＋4＋2로 7일이 되어 이틀 줄어듭니다."
  }
}
---

자료 공개에 앞서 원본 정리에 2일이 걸립니다. 정리 후 검색 색인 작성에 5일, 안내 화면 제작에 3일이 걸리고 두 작업은 서로 다른 인력이 동시에 시작합니다. 둘 다 끝나면 최종 시험을 하루 진행합니다.

중간에 쉬는 날과 추가 대기가 없다고 합시다. 색인을 거치는 경로는 2＋5＋1로 8일, 화면을 거치는 경로는 2＋3＋1로 6일입니다. 전체는 8일이 걸리며 색인을 거치는 쪽이 주공정 경로입니다.

화면 제작을 하루 줄여도 시험팀은 색인을 기다립니다. 색인 작업을 3일 줄여 2일로 만들면 이번에는 화면을 기다리므로 전체는 6일이 걸립니다. 3일을 줄인 효과가 전체에는 2일만 나타납니다.

색인과 화면이 각각 3일이면 두 경로가 모두 전체 일정을 결정합니다. 이때 한쪽만 앞당겨서는 완료일이 그대로입니다. 기간을 바꿀 때마다 어느 경로가 일정을 결정하는지 다시 계산합니다.
