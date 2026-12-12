---
{
  "id": "software-bill-materials",
  "name": "소프트웨어 자재 명세서",
  "aliases": [
    "SBOM",
    "Software Bill of Materials"
  ],
  "tags": [
    "구성 요소",
    "공급망"
  ],
  "domains": [
    "security"
  ],
  "definition": "소프트웨어 자재 명세서는 배포하는 소프트웨어를 구성하는 부품과 그 버전, 출처 및 관계 등을 식별할 수 있게 정리한 자료입니다.",
  "summary": "개발팀이 직접 선택한 라이브러리 외에도 그 라이브러리가 사용하는 구성 요소가 들어갈 수 있습니다. 어느 릴리스에 대응하는 목록인지 분명해야 합니다.",
  "relations": [
    {
      "id": "supplier-security-criticality",
      "type": "prerequisite"
    },
    {
      "id": "container-image",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-218 · Secure Software Development Framework 1.1",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf",
      "scope": "PS.3.2에서 릴리스마다 구성 요소의 출처 정보를 수집·보호·관리하고 공유하는 방법",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "현재 개발 브랜치에서 생성한 명세서 하나로 작년 배포본의 구성을 증명할 수 있을까요?",
    "answer": "그사이에 부품과 빌드 조건이 바뀌었을 수 있습니다. 작년 배포본에 연결된 명세서와 생성 근거를 확인해야 합니다."
  }
}
---

여러 팀이 사용하는 날짜 처리 라이브러리의 지원이 곧 끝납니다. 개발자는 프로젝트에서 그 이름을 직접 지정한 적이 없지만 보고서 생성 도구가 내부에서 같은 라이브러리를 사용합니다. 직접 설치한 목록만 보면 교체 대상을 놓칠 수 있습니다.

배포본별 명세서에서 구성 요소 이름과 버전, 어떤 상위 부품을 통해 포함됐는지를 확인합니다. 개발 환경에서만 쓰는 도구와 고객에게 전달한 배포본의 실제 구성이 다를 수 있으므로 목록을 생성한 대상과 시점도 살핍니다.

명세서가 있다는 사실만으로 모든 구성 요소가 안전하거나 최신이라는 뜻은 아닙니다. 목록의 빠진 항목과 출처를 검토하고 지원 정책과 비교해야 조치를 정할 수 있습니다. 이전 릴리스의 목록도 해당 버전을 쓰는 동안 필요합니다.
