---
{
  "id": "software-secure-defaults",
  "name": "소프트웨어의 안전한 기본 설정",
  "aliases": [
    "Secure Defaults",
    "Secure by Default"
  ],
  "tags": [
    "초기 상태",
    "설정 검증"
  ],
  "domains": [
    "security"
  ],
  "definition": "안전한 기본 설정은 사용자가 별도로 보호 옵션을 찾아 바꾸기 전에도 소프트웨어가 필요한 보호 수준을 유지하도록 초기값을 설계하는 원칙입니다.",
  "summary": "선택지가 많아도 대부분의 사용자는 초기값에서 시작합니다. 처음 설치한 상태에서 어떤 정보가 공개되고 누가 무엇을 바꿀 수 있는지 검토합니다.",
  "relations": [
    {
      "id": "deny-by-default",
      "type": "prerequisite"
    },
    {
      "id": "security-baseline-configuration",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-218 · Secure Software Development Framework 1.1",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf",
      "scope": "PW.9.1과 PW.9.2의 기본 설정 선정, 플랫폼 보호 기능 유지 및 설정별 설명",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "설치 안내서에 보호 옵션을 켜라고 적었지만 초기값은 꺼져 있습니다. 안전한 기본 설정이 구현됐다고 볼 수 있을까요?",
    "answer": "안내를 읽기 전에 사용되는 상태부터 보호돼야 합니다. 실제 초기 설정과 그 상태에서 가능한 동작을 확인해야 합니다."
  }
}
---

문서 협업 앱에 공유 범위를 지정하는 메뉴가 있습니다. 문서를 만드는 순간부터 전체 조직에 초안이 보이고 작성자가 나중에 공개 범위를 바꾸도록 하면 처음 몇 분 동안 의도하지 않은 공개가 발생할 수 있습니다.

새 문서는 작성자에게만 보이게 하고 공유할 때 대상과 권한을 선택하도록 설계할 수 있습니다. 설정 화면과 실제 새 문서의 공개 범위가 같은지 확인합니다. 사용자가 범위를 넓힐 때 누구에게 보이게 되는지도 설명합니다.

기본값을 고쳐 배포해도 이전 버전에서 저장한 설정이 유지될 수 있습니다. 새 설치 결과와 기존 환경을 업데이트한 결과를 따로 확인합니다. 운영자가 기본값을 바꿀 때 필요한 보호 조건이 사라지지 않는지도 검토합니다.
