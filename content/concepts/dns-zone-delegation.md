---
{
  "id": "dns-zone-delegation",
  "name": "DNS 영역과 위임",
  "aliases": [
    "Zone Cut",
    "DNS Delegation"
  ],
  "tags": [
    "권한 서버",
    "NS 레코드"
  ],
  "domains": [
    "network"
  ],
  "definition": "DNS 위임은 이름 트리의 특정 가지 아래를 별도 영역으로 나누고 그 영역을 맡은 네임 서버를 부모 쪽에서 알려 주는 방식입니다.",
  "summary": "도메인 이름에 점이 하나 늘어날 때마다 관리자가 바뀌는 것은 아닙니다. 이름 트리에서 어느 지점을 별도 영역으로 위임했는지에 따라 관리 경계가 생깁니다.",
  "relations": [
    {
      "id": "dns",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 1034",
      "url": "https://www.rfc-editor.org/rfc/rfc1034.html",
      "scope": "4.2절의 영역 경계와 부모 영역에 두는 위임용 NS 레코드",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "회사 사이트의 blog 부문을 같은 담당자가 같은 영역에서 관리합니다. 주소에 blog가 붙으면 별도 위임이 생기나요?",
    "answer": "이름의 한 단계가 늘어도 부모 쪽에 별도 영역으로 넘기는 위임이 없다면 기존 영역 안에서 관리할 수 있습니다."
  }
}
---

대학이 school.example을 관리하고 연구소가 lab.school.example 아래의 서버 이름을 직접 등록하려 합니다. 대학은 연구소가 맡을 가지에 대해 별도 영역을 두기로 했습니다.

대학 쪽 영역에는 lab.school.example을 담당하는 서버 이름을 NS 레코드로 남깁니다. 연구소가 관리하는 영역에는 그 안의 호스트 주소와 자체 권한 서버 정보 등을 둡니다. 조회자는 위임 정보를 따라 연구소 서버에 질문할 수 있습니다.

www.lab.school.example을 추가할 때마다 대학이 위임 정보를 고칠 필요는 없습니다. 다만 연구소의 권한 서버 이름이 바뀐다면 부모 쪽 안내와 자식 쪽 정보를 함께 살펴봐야 예전 서버로 문의가 가는 일을 줄일 수 있습니다.
