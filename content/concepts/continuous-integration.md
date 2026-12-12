---
{
  "id": "continuous-integration",
  "name": "지속적 통합",
  "aliases": [
    "CI",
    "Continuous Integration",
    "지속적통합",
    "지속 통합"
  ],
  "tags": [
    "GitHub Actions",
    "자동 검사",
    "빌드"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "지속적 통합은 여러 사람의 변경을 공통 코드에 자주 합치고 자동으로 빌드와 테스트를 실행해 문제를 일찍 찾는 개발 방식입니다.",
  "summary": "두 변경이 각자 검사에 통과해도 한데 합치면 실패할 수 있습니다. 작은 변경을 자주 합쳐서 검사하면 어느 변경 사이에서 동작이 달라졌는지 찾기 쉽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-branch"
    },
    {
      "type": "prerequisite",
      "id": "integration-test"
    },
    {
      "type": "related",
      "id": "merge-conflict"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "GitHub Docs · Continuous integration",
      "url": "https://docs.github.com/en/actions/get-started/continuous-integration",
      "checked": "2026-12-12",
      "scope": "공유 저장소에 자주 반영하는 이유, GitHub Actions의 이벤트별 빌드·테스트와 결과 확인"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "저장 함수는 같은 요청을 처음에는 ‘신규’, 다음에는 ‘중복’이라고 알리도록 바뀌었습니다. 두 경우 모두 저장 완료로 표시해야 하는데 화면은 예전의 ‘성공’이라는 값만 처리합니다. 파일 병합이 끝난 뒤 어떤 자동 검사를 두면 이 문제를 찾을 수 있고, 그 검사 통과로 운영 배포를 확인할 수 있을까요?",
    "answer": "실제 저장 함수와 화면을 연결해 첫 저장과 재전송 모두 완료로 표시되는지 검사합니다. 화면이 새 값을 처리하지 못하면 실패합니다. 검사 통과만으로 운영 배포 여부는 알 수 없습니다."
  }
}
---

두 사람이 서로 다른 파일을 고칩니다. 한 사람은 복습 저장 함수가 ‘성공’ 대신 ‘신규’ 또는 ‘중복’을 돌려주도록 바꿉니다. 다른 사람은 저장 결과가 ‘성공’일 때 완료를 표시하는 화면을 만듭니다. 파일은 충돌 없이 합쳐질 수 있습니다.

각자가 자기 부분만 검사했다면 문제가 드러나지 않을 수 있습니다. 두 변경을 합친 상태로 첫 저장과 재전송을 실행해 봅니다. 둘 다 완료로 표시돼야 하는데 화면이 어느 값도 알아보지 못합니다.

자동 검사에서 이 상황을 재현해 두면 다음 변경에서도 같은 문제가 생겼는지 알 수 있습니다. 실패한 검사와 최근 변경을 함께 보고, 화면이 두 결과를 모두 처리하도록 고친 뒤 다시 검사합니다.

GitHub Actions에서는 공통 브랜치에 변경을 제안하거나 반영할 때 이런 검사를 실행하도록 정할 수 있습니다. 이 학습 앱의 CI도 실행 가능한 앱을 만드는 빌드와 테스트용 데이터베이스를 이용한 복습 저장 검사를 수행합니다. 운영 환경에 새 버전을 내보내는 일은 별도 단계입니다.
