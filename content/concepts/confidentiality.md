---
{
  "id": "confidentiality",
  "name": "정보의 기밀성",
  "aliases": [
    "기밀성",
    "Confidentiality"
  ],
  "tags": [
    "정보보호 3요소",
    "CIA",
    "공개 범위",
    "정보보안기사 학습"
  ],
  "domains": [
    "security"
  ],
  "definition": "기밀성은 정보에 접근하거나 내용을 전달받을 수 있는 범위를 정하고, 그 범위 밖으로 정보가 드러나지 않도록 지키는 성질입니다.",
  "summary": "성적표에는 학생 개인에게만 보여 줄 점수와 모두에게 공개할 반 평균이 함께 있습니다. 같은 화면이라도 받는 사람에 따라 전달할 항목을 구분합니다.",
  "relations": [
    {
      "type": "related",
      "id": "authorization"
    },
    {
      "type": "related",
      "id": "tls"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST FIPS 199 · Security Objectives",
      "url": "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.199.pdf",
      "checked": "2026-12-12",
      "scope": "3절 Confidentiality의 접근·공개 제한과 허가되지 않은 정보 노출의 의미"
    },
    {
      "title": "OWASP · Authorization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      "checked": "2026-12-12",
      "scope": "Validate the Permissions on Every Request와 서버에서 접근 여부를 결정하는 원칙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 기술 자료를 대조하고 설명·예시와 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "도서관은 대출 가능한 책의 수만 공개합니다. 앱 화면에는 수량만 보이지만 누구나 받을 수 있는 응답에 대출자 이름도 담겼습니다. 정보가 정확하고 빨리 도착해도 어느 성질이 훼손됐으며 어디를 바꿔야 할까요?",
    "answer": "공개 범위를 벗어나 대출자 이름이 전달돼 기밀성이 훼손됐습니다. 서버가 공개용 응답을 만들 때 이름을 빼고 수량만 담아야 합니다."
  }
}
---

학급 성적표를 만드는 서버가 한 반의 점수를 모두 읽었습니다. 이 자료에서 반 평균을 계산하고 학생마다 자신의 점수를 확인할 수 있게 합니다. 학생 한 명이 받을 수 있는 정보는 본인의 점수와 반 평균으로 정했습니다.

브라우저에 반 전체의 점수를 보낸 뒤 본인 칸만 표시하면 어떨까요? 화면에는 한 줄만 보이지만 다른 학생의 점수도 이미 기기로 건너갔습니다. 누가 자료를 읽을 수 있는지는 화면에 표시한 범위와 다를 수 있습니다.

서버가 요청자의 권한을 확인한 뒤 허용된 항목만 응답에 담도록 설계합니다. 가상의 학생 계정 두 개로 각자에게 전달되는 자료를 비교해 보세요. 평균은 같아야 하고 개인 점수는 각자의 값만 있어야 합니다.

전송 구간을 암호화해도 수신 기기에서는 내용을 읽습니다. 누구에게 어떤 항목을 보낼지 정하는 일은 여전히 필요합니다.
