---
{
  "id": "encryption-key-rotation",
  "name": "암호화 키 교체와 기존 자료",
  "aliases": [
    "Key Rotation",
    "Key Rewrapping"
  ],
  "tags": [
    "키 버전",
    "재암호화"
  ],
  "domains": [
    "security"
  ],
  "definition": "키 교체는 새 암호화에 사용할 키를 바꾸고 기존 자료를 계속 읽을 방법과 이전 키의 사용 종료 시점을 관리하는 과정입니다.",
  "summary": "새 키를 마련해도 과거 암호문은 자동으로 바뀌지 않습니다. 상위 키를 바꾸는 경우와 자료 자체를 암호화한 키를 바꾸는 경우에 필요한 작업이 다릅니다.",
  "relations": [
    {
      "id": "envelope-encryption",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OWASP · Key Management Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html",
      "scope": "키 사용 기간과 교체에서 상위 키 교체 시 재포장 및 데이터 키 교체 시 자료 재암호화의 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "신규 문서는 새 키로 잘 열리는데 작년 문서만 읽히지 않습니다. 어떤 연결 정보를 확인할까요?",
    "answer": "작년 암호문에 대응하는 데이터 키와 이를 보호한 상위 키 버전을 찾습니다. 이전 버전이 유지되는지 또는 전환 과정에서 누락된 자료가 있는지 확인합니다."
  }
}
---

사진 보관소가 오래된 상위 키를 새 버전으로 바꿉니다. 사진 본문을 암호화한 데이터 키는 여전히 사용할 수 있습니다. 이 경우 각 데이터 키를 새 상위 키로 다시 보호해 두면 큰 사진 파일 자체는 그대로 둘 수 있습니다.

반대로 데이터 키까지 바꿔 기존 사진을 새 키로 보호하려면 사진 본문을 다시 암호화해야 합니다. 상위 키만 교체해도 아래의 데이터 키 사용 기간이 처음부터 다시 계산되는 것은 아닙니다.

전환 중에는 같은 저장소에 여러 키 버전의 자료가 함께 남습니다. 어떤 자료와 백업이 이전 키에 의존하는지 확인하고 새 절차로 읽을 수 있는지를 검증하기 전에 이전 키를 없애면 과거 기록을 복구하기 어려워집니다.
