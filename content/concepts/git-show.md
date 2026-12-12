---
{
  "id": "git-show",
  "name": "커밋과 과거 파일 확인",
  "aliases": [
    "git show"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "git show는 지정한 Git 객체에 맞게 커밋의 설명과 변경 또는 특정 시점의 파일 내용을 보여 줍니다.",
  "summary": "커밋이 바꾼 줄과 그 시점에 존재한 완전한 파일은 서로 다른 질문에 답합니다. 과거 내용을 확인하기 위해 작업 중인 파일을 교체할 필요가 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-log"
    },
    {
      "type": "related",
      "id": "git-diff"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-show Documentation",
      "url": "https://git-scm.com/docs/git-show",
      "checked": "2026-12-12",
      "scope": "객체 종류별 출력"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "작업 중인 문서를 그대로 두고 직전 부모 버전의 안내문 전체를 읽고 싶습니다. 어떤 대상을 지정할까요?",
    "answer": "예를 들어 git show HEAD^:README.md처럼 부모 커밋과 파일 경로를 함께 지정하면 해당 버전의 내용을 볼 수 있습니다."
  }
}
---

버전 v2.1에 포함된 설정 파일에서 연결 제한이 몇 회였는지 알고 싶습니다. 그 버전을 만든 마지막 커밋은 도움말만 고쳤습니다. 커밋의 차이에 설정이 보이지 않아도 파일은 존재할 수 있습니다.

저장소 루트에서 git show v2.1:config.json을 실행하면 그 시점의 파일 전체를 읽습니다. 당시 기본값이 3이었다면 훨씬 전부터 있던 값도 그대로 확인할 수 있습니다.

반대로 기본값을 바꾼 커밋을 찾았다면 git show에 해당 커밋 번호를 주어 설명과 실제 수정을 대조합니다. 값이 언제 달라졌는지와 배포본에 무엇이 들어갔는지를 구별합니다.
