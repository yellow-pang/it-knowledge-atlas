---
{
  "id": "logql-filters",
  "name": "LogQL로 로그 범위 좁히기",
  "aliases": [
    "LogQL",
    "Grafana Loki",
    "로키 로그 검색",
    "로그 필터"
  ],
  "tags": [
    "스트림 선택자",
    "문자열 포함",
    "제외 조건",
    "대소문자"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "LogQL은 Loki에 모인 로그를 검색하고 집계하는 질의 언어입니다. 로그 묶음을 고른 뒤 각 줄이 어떤 조건을 통과해야 하는지 차례로 지정할 수 있습니다.",
  "summary": "저장 서비스의 시간 초과를 찾으려면 먼저 서비스와 시간대를 좁힙니다. 그다음 원하는 단어가 들어간 줄만 남기고 정기 점검으로 생긴 줄을 제외할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "logs"
    },
    {
      "type": "related",
      "id": "request-timeout"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Grafana Loki · Log queries",
      "url": "https://grafana.com/docs/loki/latest/query/log_queries/",
      "checked": "2026-12-12",
      "scope": "Log stream selector, Log pipeline, Line filter expression 절의 문자열 포함·제외 조건, 대소문자 및 처리 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 줄이 모두 같은 시간대의 같은 서비스에 속합니다. 내용은 각각 ‘timeout save’, ‘timeout probe’, ‘Timeout save’입니다. LogQL의 문자열 조건 |= \"timeout\" 다음에 != \"probe\"를 적용하면 어떤 줄이 남을까요? 나머지는 왜 빠질까요?",
    "answer": "첫째 줄만 남습니다. 둘째 줄은 probe가 있어 제외되고 셋째 줄은 첫 글자가 대문자여서 소문자 timeout을 포함하지 않습니다."
  }
}
---

여러 서비스가 한곳에 남긴 기록에서 복습 저장이 늦어진 원인을 조사합니다. 먼저 문제가 일어난 시간대로 범위를 줄입니다. 예에서는 저장 앱의 모든 기록에 service라는 레이블과 review라는 값이 붙어 있습니다.

Loki에서 {service="review"}라는 선택자는 이 레이블 값이 일치하는 로그 묶음을 고릅니다. 다른 서비스의 본문에 review라는 단어가 나오더라도 레이블 값이 다르면 선택되지 않습니다.

뒤에 |= "timeout"을 붙이면 선택한 묶음에서 소문자 timeout을 포함하는 줄만 남습니다. 이 문자열 필터는 대소문자를 구별하므로 Timeout으로만 적힌 줄은 빠집니다.

정기 점검 기록에는 probe라는 단어가 들어간다고 합시다. 전체 식을 {service="review"} |= "timeout" != "probe"로 쓰면 앞의 조건을 통과한 줄 중 probe가 포함된 줄을 제외합니다.

문자열 조건은 그 단어의 용도까지 구분하지 못합니다. 실제 저장 오류에 ‘probe 결과 참고’라는 문구가 들어가도 빠집니다. 조사하려는 오류가 보이지 않는다면 제외 조건을 풀어 어떤 기록이 더 나타나는지 비교합니다.
