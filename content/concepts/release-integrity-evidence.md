---
{
  "id": "release-integrity-evidence",
  "name": "소프트웨어 배포본의 무결성 확인",
  "aliases": [
    "Release Integrity Verification",
    "배포 서명"
  ],
  "tags": [
    "배포 파일",
    "검증 정보"
  ],
  "domains": [
    "security"
  ],
  "definition": "배포본 무결성 확인은 받은 파일이 제작자가 제공한 결과와 일치하는지를 신뢰할 수 있는 검증 정보와 대조하는 일입니다.",
  "summary": "해시는 파일의 차이를 찾는 데 유용합니다. 그 해시를 누가 제공했는지까지 확인하려면 신뢰할 수 있는 배포 경로나 서명 정보가 필요합니다.",
  "relations": [
    {
      "id": "digital-signature",
      "type": "prerequisite"
    },
    {
      "id": "cryptographic-hash",
      "type": "related"
    },
    {
      "id": "software-bill-materials",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-218 · Secure Software Development Framework 1.1",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf",
      "scope": "PS.2.1의 소프트웨어 무결성 검증 정보 제공과 전자 서명 및 해시 활용 사례",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "설치 파일과 해시를 같은 미확인 경로에서 받아 값이 맞았습니다. 제작자의 공식 배포본임을 어디까지 확인한 걸까요?",
    "answer": "파일이 함께 받은 값과 일치한다는 점만 확인했습니다. 해시 정보의 출처를 신뢰할 근거나 제작자의 유효한 서명이 더 필요합니다."
  }
}
---

같은 이름의 설치 파일을 본사 자료실과 지역 보관소에서 받았습니다. 파일 크기는 같지만 해시가 다릅니다. 두 파일의 내용이 다르다는 점은 알 수 있지만 어느 쪽이 승인된 릴리스인지는 이 비교만으로 정하기 어렵습니다.

제작자가 해당 릴리스의 해시 목록에 전자 서명을 붙여 제공했다면 먼저 신뢰할 수 있는 제작자 공개 키로 서명을 확인합니다. 이어서 원하는 플랫폼과 버전에 해당하는 값을 찾아 받은 파일의 해시와 비교할 수 있습니다.

일치하는 결과는 받은 바이트와 서명된 기록의 관계를 보여 줍니다. 제작 과정이 올바랐는지나 그 버전이 우리 운영 환경에 적합한지까지 증명하지는 않습니다. 적용할 버전의 승인과 배포 파일 확인은 각각 기록합니다.
