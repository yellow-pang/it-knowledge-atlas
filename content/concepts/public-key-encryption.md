---
{
  "id": "public-key-encryption",
  "name": "공개키 암호화",
  "aliases": [
    "비대칭키 암호화",
    "Public-key encryption",
    "Asymmetric encryption"
  ],
  "tags": [
    "키 쌍",
    "공개키",
    "개인키",
    "수신자",
    "정보보안기사 학습"
  ],
  "domains": [
    "security"
  ],
  "definition": "공개키 암호화는 받는 사람의 공개키로 원문을 암호화하고 그에 대응하는 개인키로 복호화하는 방식입니다.",
  "summary": "여러 사람이 한 기관에 비밀 자료를 보낼 때 그 기관의 공개키를 공유할 수 있습니다. 복호화에 필요한 개인키는 받는 쪽에서만 관리합니다. 보내는 쪽은 공개키가 실제로 그 기관의 것인지 확인해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "symmetric-encryption"
    },
    {
      "type": "related",
      "id": "server-certificate"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "AWS KMS · RSA key specs",
      "url": "https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html",
      "checked": "2026-12-12",
      "scope": "RSA key specs에서 암호화용 키 쌍의 공개키·개인키 역할과 입력 크기 제한"
    },
    {
      "title": "AWS KMS · Envelope encryption",
      "url": "https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html",
      "checked": "2026-12-12",
      "scope": "Envelope encryption에서 본문을 보호하는 데이터 키와 그 키를 보호하는 키를 조합하는 방법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 기술 자료를 대조하고 설명·예시와 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 지점이 본사에 각각 큰 파일을 보냅니다. 지점마다 파일을 대칭키로 암호화한 뒤 그 키를 본사의 암호화용 공개키로 보호합니다. 본사는 어떤 순서로 파일을 읽나요? 본사의 공개키를 아는 다른 지점도 같은 방법으로 읽을 수 있나요?",
    "answer": "본사는 개인키로 해당 파일의 대칭키를 되찾고 그 대칭키로 파일을 복호화합니다. 공개키만 아는 다른 지점은 본사의 개인키가 필요한 첫 단계를 수행할 수 없습니다."
  }
}
---

연구소 한 곳이 여러 협력사로부터 자료를 받습니다. 각 협력사가 만든 자료는 연구소만 받아 읽어야 합니다. 다른 협력사에 자료가 공개되면 안 됩니다. 누가 복호화할 수 있어야 하는지가 설계의 출발점입니다.

연구소는 암호화용 공개키와 그에 대응하는 개인키를 한 쌍으로 관리합니다. 협력사에는 연구소의 것임을 확인할 수 있는 공개키를 배포합니다. 여러 협력사가 같은 공개키를 써도 각자 보낸 자료를 읽을 개인키는 연구소만 갖습니다.

예를 들어 RSA를 이용한 공개키 암호화는 한 번에 암호화할 수 있는 원문의 크기에 제한이 있습니다. 큰 파일은 별도의 대칭키로 암호화하고 그 짧은 키를 연구소의 공개키로 암호화할 수 있습니다.

공개키는 여러 사람이 알 수 있습니다. 연구소가 자료를 복호화했다는 사실만으로 어느 협력사가 보냈는지까지 알 수는 없습니다.
