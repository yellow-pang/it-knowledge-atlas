---
{
  "id": "envelope-encryption",
  "name": "봉투 암호화",
  "aliases": [
    "Envelope Encryption",
    "DEK",
    "KEK"
  ],
  "tags": [
    "데이터 키",
    "키 분리"
  ],
  "domains": [
    "security"
  ],
  "definition": "봉투 암호화는 실제 자료를 암호화하는 데이터 키와 그 데이터 키를 보호하는 상위 키를 따로 두는 방식입니다.",
  "summary": "데이터 암호화 키를 DEK, 그 키를 암호화하는 키를 KEK라고 합니다. 저장된 자료를 읽을 수 있는 권한과 상위 키를 사용할 권한을 구분할 수 있습니다.",
  "relations": [
    {
      "id": "symmetric-encryption",
      "type": "prerequisite"
    },
    {
      "id": "least-privilege",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OWASP · Cryptographic Storage Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html",
      "scope": "데이터 암호화 키와 키 암호화 키의 역할 및 별도 저장 필요성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "보관소에 문서 암호문과 암호화된 데이터 키가 함께 있습니다. 파일을 가져오기만 하면 바로 열 수 있을까요?",
    "answer": "데이터 키를 복원하려면 이를 보호한 상위 키를 사용할 권한과 절차가 필요합니다. 평문 데이터 키를 함께 보관한 경우와 다릅니다."
  }
}
---

문서 보관소가 보고서 본문을 암호화해 저장합니다. 파일마다 사용한 데이터 키를 평문으로 바로 옆에 놓으면 파일을 읽을 수 있는 사람이 키도 함께 얻을 수 있습니다. 반대로 키를 남기지 않으면 나중에 내용을 열 수 없습니다.

데이터 키를 별도 관리되는 상위 키로 암호화하고 그 결과를 암호문 옆에 보관할 수 있습니다. 문서를 읽을 때는 허용된 절차로 보호된 데이터 키를 복원한 뒤 그 키로 본문을 읽습니다. 어떤 상위 키가 필요한지도 식별해야 합니다.

상위 키까지 같은 위치에서 같은 권한으로 읽을 수 있다면 분리의 이점이 줄어듭니다. 두 종류의 키를 쓴다는 수보다 키를 사용할 수 있는 주체와 자료 저장소를 관리하는 주체가 실제로 어떻게 구분되는지 살핍니다.
