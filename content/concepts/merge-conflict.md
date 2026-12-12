---
{
  "id": "merge-conflict",
  "name": "병합 충돌",
  "aliases": [
    "Merge Conflict",
    "병합충돌",
    "머지 충돌",
    "Git 충돌"
  ],
  "tags": [
    "공통 조상",
    "충돌 해결",
    "git merge"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "병합 충돌은 Git이 갈라진 작업을 합칠 때 일부 변경의 최종 내용을 자동으로 정하지 못해 병합을 멈춘 상태입니다.",
  "summary": "같은 줄을 서로 다르게 고쳤다면 두 변경의 의도를 확인합니다. 최종 내용을 직접 편집하고 충돌을 해결했다고 표시한 다음 병합을 마칩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-branch"
    },
    {
      "type": "related",
      "id": "continuous-integration"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Pro Git 2판 · 3.2 Basic Branching and Merging",
      "url": "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
      "checked": "2026-12-12",
      "scope": "공통 조상과 두 끝점의 3방향 병합, 같은 부분의 충돌 표시, 해결 후 스테이징과 병합 커밋"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 브랜치가 같은 제목 ‘복습’을 각각 ‘오늘 복습’, ‘복습 퀴즈’로 바꿔 병합이 멈췄습니다. 날짜 범위와 퀴즈라는 뜻을 모두 살리려면 어떤 제목으로 고치고 어떻게 병합을 마칠까요?",
    "answer": "예를 들어 ‘오늘의 복습 퀴즈’로 고치고 충돌 표시를 지웁니다. git add로 해결한 파일을 담고 git status로 미해결 파일이 없는지 확인한 뒤 git commit으로 병합을 마칩니다."
  }
}
---

두 브랜치가 갈라지기 직전의 공통 커밋에서 제목은 ‘복습’이었습니다. main에서는 날짜 범위를 드러내려고 ‘오늘 복습’으로 바꾸고, quiz에서는 활동을 드러내려고 ‘복습 퀴즈’로 바꿨습니다.

main에서 quiz를 병합하면 Git은 공통 커밋과 양쪽의 내용을 비교합니다. 한쪽만 제목을 바꿨다면 보통 그 변경을 반영할 수 있습니다. 여기서는 같은 줄을 서로 다르게 바꿔 충돌이 납니다.

Git이 텍스트 파일에 두 후보를 구분하는 표시를 남깁니다. 둘 중 하나를 택하면 다른 쪽이 넣으려던 정보가 사라집니다. 두 뜻을 모두 담기로 했다면 해당 부분을 ‘오늘의 복습 퀴즈’ 한 줄로 고치고 충돌 표시를 지웁니다.

git add로 고친 파일을 담고 git status로 미해결 파일이 없는지 확인합니다. Git은 담은 내용을 해결안으로 받아들이므로 문구가 화면에 맞게 보이는지도 직접 점검합니다. 마지막으로 git commit으로 병합을 마칩니다.
