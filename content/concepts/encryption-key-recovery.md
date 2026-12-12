---
{
  "id": "encryption-key-recovery",
  "name": "암호화 키의 복구와 폐기",
  "aliases": [
    "Key Recovery",
    "Key Destruction"
  ],
  "tags": [
    "키 백업",
    "보존 기간"
  ],
  "domains": [
    "security"
  ],
  "definition": "암호화 키의 복구와 폐기 관리는 보존 중인 자료에 필요한 키를 안전하게 되살릴 수 있게 하고 더 이상 필요하지 않을 때 관련 사본을 정리하는 일입니다.",
  "summary": "암호문만 백업하면 장애 때 자료를 읽지 못할 수 있습니다. 키를 복구할 수 있는 기간과 자료를 읽어야 하는 기간을 함께 검토합니다.",
  "relations": [
    {
      "id": "encryption-key-rotation",
      "type": "prerequisite"
    },
    {
      "id": "incident-recovery-verification",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OWASP · Key Management Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html",
      "scope": "Escrow and Backup의 장기 암호문 복구와 Zeroization and Destruction의 사본별 폐기 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "장기 백업 중 가장 오래된 분기의 암호문만 시험 복원에서 빠졌습니다. 왜 그 분기도 표본에 넣을 가치가 있을까요?",
    "answer": "오래된 키 버전이나 이전 관리 체계를 사용했을 수 있습니다. 최신 자료를 읽었다는 결과만으로 과거 키의 복구 경로까지 확인되지 않습니다."
  }
}
---

오래된 설계 도면을 별도 저장소에 백업했습니다. 몇 년 뒤 원래의 키 관리 환경을 교체한 다음 이전 도면을 복원했더니 파일 수와 크기는 맞지만 내용을 확인하지 못합니다. 당시 쓰던 키를 사용할 경로가 남아 있지 않았습니다.

복구 훈련에는 승인된 담당자가 별도 보호된 키 복구 수단을 이용해 표본 도면을 다시 읽는 과정도 포함합니다. 키를 복원할 수 있는 주체와 기록을 관리해야 자료 보존이 뜻하지 않은 접근 허용으로 이어지지 않습니다.

보존이 끝나면 다른 자료나 장기 백업이 같은 키에 여전히 의존하는지 확인합니다. 필요한 복구와 보존 조건을 충족하고 더 이상 쓰지 않는 비밀 키라면 운영본 외에 별도 백업과 보관 사본까지 어디에 남았는지 검토해 정리합니다.
