---
{
  "id": "git-reflog",
  "name": "로컬 참조 이동 기록",
  "aliases": [
    "git reflog"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "참조 로그는 로컬 저장소에서 브랜치 끝이나 HEAD가 어느 커밋에서 어디로 이동했는지를 기록합니다.",
  "summary": "현재 이력에서 바로 보이지 않는 작업 지점을 찾는 데 쓸 수 있습니다. 각 저장소에서 따로 남고 시간이 지나면 만료될 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-branch"
    },
    {
      "type": "compare",
      "id": "git-log"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-reflog Documentation",
      "url": "https://git-scm.com/docs/git-reflog",
      "checked": "2026-12-12",
      "scope": "참조 갱신 이력과 만료"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "HEAD@{1}과 HEAD^는 항상 같은 커밋을 뜻할까요?",
    "answer": "전자는 이 저장소에서 HEAD가 직전에 가리킨 값이고 후자는 현재 커밋의 첫 부모입니다. 브랜치를 옮긴 뒤라면 서로 다를 수 있습니다."
  }
}
---

개인 작업 브랜치에서 커밋 세 개를 정리한 뒤 중간에 만들었던 예시가 사라진 것을 발견했습니다. 현재 브랜치의 부모만 따라가면 정리한 뒤의 커밋만 보입니다.

git reflog로 이 저장소의 HEAD가 가리켰던 지점을 살펴봅니다. 정리 직전의 후보를 찾아 git show로 실제 파일을 확인합니다. 브랜치를 전환한 기록도 섞일 수 있어 무조건 바로 전 항목이 정답은 아닙니다.

같은 저장소를 새로 복제한 동료에게 내 이동 기록이 그대로 따라가지는 않습니다. 커밋하지 않고 편집기에서만 지운 내용도 여기서 찾는다고 보장할 수 없습니다.
