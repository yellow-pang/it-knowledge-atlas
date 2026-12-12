---
{
  "id": "symmetric-encryption",
  "name": "대칭키 암호",
  "aliases": [
    "대칭키 암호화",
    "Symmetric encryption",
    "비밀키 암호"
  ],
  "tags": [
    "암호화",
    "복호화",
    "데이터 키",
    "봉투 암호화",
    "정보보안기사 학습"
  ],
  "domains": [
    "security"
  ],
  "definition": "대칭키 암호는 읽을 수 있는 원문을 암호문으로 바꿀 때와 원문을 되찾을 때 같은 비밀키를 쓰는 방식입니다.",
  "summary": "백업 파일을 암호화하면 나중에 복원할 때도 그 파일에 맞는 키가 필요합니다. 누가 키를 쓸 수 있는지, 백업이 필요한 동안 그 키를 계속 사용할 수 있는지도 설계에 포함합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "confidentiality"
    },
    {
      "type": "related",
      "id": "recovery-objectives"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST CSRC · Symmetric key algorithm",
      "url": "https://csrc.nist.gov/glossary/term/symmetric_key_algorithm",
      "checked": "2026-12-12",
      "scope": "암호화와 복호화에 같은 비밀키를 사용하는 특성"
    },
    {
      "title": "AWS KMS · Envelope encryption",
      "url": "https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html",
      "checked": "2026-12-12",
      "scope": "Envelope encryption 절의 데이터 키와 이를 보호하는 별도 키의 역할, 암호화된 데이터 키의 저장"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 기술 자료를 대조하고 설명·예시와 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "월별 보고서를 각각 다른 대칭키로 보호했습니다. 1월 키와 2월 키 중 2월 키만 남아 있고, 1월 키를 복원할 방법이 없습니다. 같은 암호 방식을 썼다면 두 달의 보고서를 모두 원문으로 되돌릴 수 있나요?",
    "answer": "각 파일에 사용한 키가 필요합니다. 2월 키로 2월 보고서를 복호화할 수 있어도 그 키로 1월 보고서까지 정상 복원할 수는 없습니다."
  }
}
---

학습 서비스가 밤마다 기록을 파일로 백업합니다. 읽을 수 있는 원문을 암호문으로 바꿀 때 쓰는 비밀 값을 키라고 합니다. 암호문에서 다시 원문을 되찾는 작업이 복호화입니다.

이 서비스가 오늘 백업에 쓴 대칭키를 A라고 합시다. 오늘 파일을 복원할 때도 A가 필요합니다. 내일부터는 새 키 B를 쓰기로 했더라도 오늘 만든 파일에 맞는 키는 여전히 A입니다.

키를 보관하는 방법 중 하나가 봉투 암호화입니다. 백업 파일을 암호화한 키를 데이터 키라고 합니다. 이 키 자체도 별도의 키로 암호화해 보호합니다. 암호화된 데이터 키는 백업 파일 옆에 보관할 수 있습니다.

복원 시험에서는 백업 파일이 열리는지만 확인하지 않습니다. 복원 담당 서비스가 데이터 키를 되찾아 시험용 백업에서 예상한 기록을 읽을 수 있는지까지 확인합니다.
