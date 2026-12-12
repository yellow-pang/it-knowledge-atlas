---
{
  "id": "work-breakdown-structure",
  "name": "작업 분류 체계",
  "aliases": [
    "WBS",
    "Work Breakdown Structure",
    "작업 분해 구조",
    "작업분류체계"
  ],
  "tags": [
    "작업 패키지",
    "범위 분해",
    "WBS 사전",
    "업무 할당"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "작업 분류 체계(WBS)는 프로젝트 범위에 속한 일을 관리할 수 있는 크기의 작업 묶음으로 나누어 상하 관계로 나타낸 구조입니다.",
  "summary": "예약 앱을 화면과 서버로만 나누면 양쪽이 함께 해야 하는 연동 시험이 빠질 수 있습니다. 분해한 일을 다시 모아 약속한 결과를 모두 만들 수 있는지 점검합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "project-scope"
    },
    {
      "type": "related",
      "id": "tree"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "APM · Use of product breakdown structures and work breakdown structures",
      "url": "https://www.apm.org.uk/resources/find-a-resource/use-of-product-breakdown-structures-and-work-breakdown-structures/",
      "checked": "2026-12-12",
      "scope": "작업의 계층적 분해와 작업 패키지, 상세 정보를 담는 WBS 사전, 산출물 분류와의 구분"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "“계정 이관” 아래에 자료 추출과 형식 변환만 있습니다. 변환 뒤 누락 여부를 확인해 보고서를 제출해야 한다면 WBS와 WBS 사전에 무엇을 더할까요?",
    "answer": "이관 결과 검증이라는 작업 묶음을 추가합니다. 사전에는 대조 대상과 누락 판정 기준, 검증 담당자, 제출할 결과 보고서를 적어 작업의 범위와 종료 조건을 분명히 합니다."
  }
}
---

학교가 강의실 예약 앱을 도입합니다. 전체 일을 예약 기능 구현, 기존 예약 이관, 현장 전환 준비로 나눕니다. 이 가운데 이관은 다시 자료 추출, 형식 변환, 이관 결과 검증으로 나눌 수 있습니다.

이관 결과 검증을 별도 작업 묶음으로 정했다면 담당자는 예약 번호 대조와 중복 시간 확인을 맡습니다. 어디까지 검사하고 어떤 기록을 남길지 WBS 사전에 적으면 다른 팀도 작업 경계를 이해할 수 있습니다.

기능 구현팀에도 이관팀에도 같은 중복 예약 검사가 잡혀 있다면 대상과 시점을 대조합니다. 하나는 새 예약 기능 시험이고 하나는 옛 자료의 오류 검사라면 목적을 이름에 드러내 두 작업을 구별합니다.

작업 묶음이 위아래로 연결된 것은 어느 일에 속하는지 보여 줍니다. 앞에서 적은 기능 구현이 모두 끝나야만 자료 추출을 시작할 수 있다는 뜻은 아닙니다. 시작 순서는 실제로 필요한 입력과 준비 조건으로 판단합니다.
