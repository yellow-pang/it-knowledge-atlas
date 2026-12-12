---
{
  "id": "digital-signature",
  "name": "디지털 서명",
  "aliases": [
    "Digital signature",
    "공개키 기반 전자서명"
  ],
  "tags": [
    "서명 검증",
    "공개키",
    "개인키",
    "무결성",
    "정보보안기사 학습"
  ],
  "domains": [
    "security"
  ],
  "definition": "디지털 서명은 개인키로 데이터에 대한 서명을 만들고, 대응하는 공개키로 서명과 데이터가 서로 맞는지 확인하는 기술입니다.",
  "summary": "누구나 읽을 수 있는 배포 파일에도 서명을 붙일 수 있습니다. 서명 검증으로 출처를 판단하려면 검증에 쓰는 공개키가 배포자의 것이라고 신뢰할 근거도 있어야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "data-integrity"
    },
    {
      "type": "compare",
      "id": "public-key-encryption"
    },
    {
      "type": "related",
      "id": "cryptographic-hash"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST FIPS 186-5 · Digital Signature Standard",
      "url": "https://csrc.nist.gov/pubs/fips/186-5/final",
      "checked": "2026-12-12",
      "scope": "초록의 무단 변경 검출과 서명자 확인 목적"
    },
    {
      "title": "AWS KMS · RSA key specs",
      "url": "https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html",
      "checked": "2026-12-12",
      "scope": "RSA key specs에서 서명 생성·검증의 입력과 키 역할, AWS KMS에서 암호화용과 서명용 키 사용 목적의 분리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 기술 자료를 대조하고 설명·예시와 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "출판사가 전자책 파일에 서명했습니다. 같은 서명을 붙인 채 책의 오탈자 한 곳을 고쳐 배포했습니다. 출판사의 서명 검증용 공개키로 무엇을 확인할 수 있을까요? 원래의 서명은 책을 비밀로 유지해 주나요?",
    "answer": "파일 내용이 바뀌어 수정본은 기존 서명 검증을 통과하지 못합니다. 수정본에는 새 서명이 필요합니다. 서명만으로는 책 내용을 숨길 수 없습니다."
  },
  "comparisonTable": {
    "caption": "서로 다른 목적으로 마련한 두 키 쌍",
    "columns": [
      "목적",
      "만드는 쪽",
      "받는 쪽"
    ],
    "rows": [
      [
        "내용 보호",
        "수신자의 공개키로 암호화",
        "수신자의 개인키로 복호화"
      ],
      [
        "출처와 변경 확인",
        "발신자의 개인키로 서명",
        "발신자의 공개키로 검증"
      ]
    ]
  }
}
---

지도 제작사가 무료 지도 파일과 그 파일의 서명을 공개했습니다. 사용자는 지도 제작사의 검증용 공개키를 미리 신뢰할 수 있는 경로로 확인해 두었습니다. 이 키로 무엇을 확인할 수 있을까요?

제작사는 서명용 개인키로 지도 파일에 대한 서명을 만듭니다. 사용자는 내려받은 파일과 서명, 확인해 둔 공개키를 검증 프로그램에 넣습니다. 검증에 성공하면 대응하는 개인키로 서명된 내용과 받은 내용이 일치한다는 근거가 생깁니다.

이 판단은 개인키가 안전하게 관리됐다는 전제에 의존합니다. 또한 제작사가 길 이름을 잘못 적은 채 서명했다면 검증은 성공해도 지도에는 오기가 남습니다.

파일을 공개하면서도 서명으로 출처와 변경 여부를 확인할 수 있습니다. 내용을 특정 수신자만 읽어야 한다면 별도의 암호화도 필요합니다.
