---
{
  "id": "git-archive",
  "name": "특정 버전의 소스 묶음",
  "aliases": [
    "git archive"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "git archive는 지정한 커밋이나 트리의 파일들을 선택해 하나의 배포용 묶음으로 만듭니다.",
  "summary": "현재 디렉터리에 보이는 모든 내용을 담지 않습니다. 어떤 시점을 골랐고 어떤 경로를 포함했는지에 따라 결과가 정해집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-tag"
    },
    {
      "type": "related",
      "id": "git-ignore"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-archive Documentation",
      "url": "https://git-scm.com/docs/git-archive",
      "checked": "2026-12-12",
      "scope": "트리 기준 압축과 경로 제한"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "태그를 만든 뒤 작업 폴더에 사용 설명서를 추가했습니다. 그 태그의 묶음에서 설명서가 보이지 않는 이유는 무엇인가요?",
    "answer": "묶음의 기준은 태그가 가리킨 트리입니다. 뒤에 추가한 파일은 그 시점의 트리에 없으므로 포함되지 않습니다."
  }
}
---

개발자가 예제 프로젝트의 v1.0 버전을 수업용으로 나눠 주려 합니다. 작업 폴더에는 아직 등록하지 않은 메모와 새로 빌드한 파일, 다음 버전의 코드가 섞여 있습니다.

git archive --format=zip v1.0 examples/를 사용하면 해당 태그에 들어 있는 examples 경로의 자료를 ZIP 형식으로 출력할 수 있습니다. 파일로 받으려면 출력 경로도 지정합니다.

실행에 필요한 설정이 선택한 폴더 밖에 있거나 추적하지 않는 생성물이라면 묶음에서 빠질 수 있습니다. 받는 사람의 조건을 따라 빈 폴더에 풀고 안내서만으로 실행 가능한지 확인합니다.
