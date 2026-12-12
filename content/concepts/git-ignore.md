---
{
  "id": "git-ignore",
  "name": "추적하지 않을 경로 패턴",
  "aliases": [
    "gitignore"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": ".gitignore는 아직 추적하지 않은 경로 중 Git이 평소 변경 후보에서 제외할 대상을 패턴으로 정하는 파일입니다.",
  "summary": "빌드 결과처럼 다시 만들 수 있는 파일을 구분합니다. 이미 추적하는 파일의 변경을 숨기거나 과거 기록을 지워 주지는 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-status"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - gitignore Documentation",
      "url": "https://git-scm.com/docs/gitignore",
      "checked": "2026-12-12",
      "scope": "미추적 경로와 예외 패턴"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "동료도 제외해야 하는 빌드 폴더와 내 편집기에서만 생기는 임시 파일은 어디서 관리할까요?",
    "answer": "공통 규칙은 저장소의 .gitignore로 공유합니다. 개인만의 제외 대상은 로컬 제외 파일이나 사용자 설정에 둘 수 있습니다."
  }
}
---

프로그램을 실행할 때마다 logs 아래에 실행 기록이 생깁니다. 팀에서 예시 파일 하나만 공유하려고 logs/와 !logs/example.txt를 차례로 적었는데 예시가 나타나지 않습니다.

디렉터리 전체가 제외되면 Git이 안쪽 경로를 살피지 않아 자식 파일을 다시 포함할 수 없습니다. 저장소 루트의 규칙에서 /logs/*로 바로 아래 항목을 제외하고 !/logs/example.txt로 예외를 지정합니다.

이미 추적하는 기록 파일은 새 규칙을 써도 변경 목록에 남습니다. 규칙이 맞는지 확인할 때는 그 파일이 등록된 적이 있는지와 어떤 패턴에 해당하는지를 분리해 봅니다.
