---
{
  "id": "http-create-if-absent",
  "name": "HTTP 부재 조건부 생성",
  "aliases": [
    "If-None-Match 별표",
    "조건부 PUT"
  ],
  "tags": [
    "최초 생성",
    "사전 조건"
  ],
  "domains": [
    "network"
  ],
  "definition": "If-None-Match에 별표를 지정하면 대상 자원에 현재 표현이 없을 때만 요청을 수행하도록 요구합니다.",
  "summary": "새 문서를 정해 둔 주소에 처음 한 번만 만들려는 경우에 쓸 수 있습니다. 요청 직전에 따로 존재 여부를 확인하면 생길 수 있는 시간 차를 줄입니다.",
  "relations": [
    {
      "id": "http-validator-strength",
      "type": "prerequisite"
    },
    {
      "id": "http-if-match",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 9110",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html",
      "scope": "13.1.2절의 If-None-Match 별표와 GET·HEAD 이외 요청에서의 실패 응답",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "업로드 후 응답을 받지 못해 같은 부재 조건으로 다시 보냈더니 412가 왔습니다. 첫 시도가 성공했다고 확정해도 될까요?",
    "answer": "현재 표현이 있다는 사실만 알 수 있습니다. 다른 사용자가 만든 것일 수도 있으므로 저장된 자료를 조회해 최초 요청의 결과와 비교합니다."
  }
}
---

두 지점이 같은 날짜의 마감표를 만들려고 합니다. 각각 저장 전에 조회했을 때에는 그날 자료가 아직 없었습니다. 둘 다 그대로 전체 내용을 저장하면 뒤의 요청이 앞의 결과를 덮을 수 있습니다.

각 지점에서 같은 주소에 PUT 요청을 보내며 If-None-Match의 값으로 별표를 지정합니다. 서버가 조건과 저장을 한 단위로 처리하면 먼저 생성한 뒤에 도착한 요청은 현재 표현이 있어 412로 거절됩니다.

같은 필드라도 읽기 요청에서는 실패를 알리는 방식이 다릅니다. GET이나 HEAD에서 조건이 거짓이면 일반적으로 304로 답합니다. 이 조건은 특정 주소만 대상으로 하므로 다른 주소에 동일한 마감표가 생기는 것까지 막지는 않습니다.
