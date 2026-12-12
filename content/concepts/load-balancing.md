---
{
  "id": "load-balancing",
  "name": "부하 분산",
  "aliases": [
    "Load Balancing",
    "로드 밸런싱",
    "로드 밸런서",
    "Load Balancer"
  ],
  "tags": [
    "라운드 로빈",
    "최소 연결",
    "NGINX",
    "least_conn"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "부하 분산은 여러 서버가 같은 일을 맡을 수 있을 때 정해 둔 기준으로 각 요청을 처리할 서버를 고르는 방법입니다.",
  "summary": "서버 두 대에 요청을 번갈아 보내면 건수는 비슷해집니다. 어떤 요청이 유난히 오래 걸린다면 지금 열려 있는 연결 수를 보고 다음 서버를 고를 수도 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "reverse-proxy"
    },
    {
      "type": "related",
      "id": "tcp-connection"
    },
    {
      "type": "related",
      "id": "availability-zone"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NGINX · Using nginx as HTTP load balancer",
      "url": "https://nginx.org/en/docs/http/load_balancing.html",
      "checked": "2026-12-12",
      "scope": "Load balancing methods와 Least connected load balancing 절의 순환 배정과 활성 연결 수 기준"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 가중치의 서버 A와 B가 정상입니다. A에는 활성 연결이 5개, B에는 2개이고 라운드 로빈 순서는 다음이 A입니다. 라운드 로빈과 최소 연결 방식은 각각 어디로 보낼까요? 연결 수만으로 응답 속도를 단정하기 어려운 이유는 무엇일까요?",
    "answer": "라운드 로빈은 순서에 따라 A를, 최소 연결은 활성 연결이 더 적은 B를 고릅니다. 연결마다 처리할 일의 양과 남은 시간이 다를 수 있어 B가 먼저 끝낸다고 장담할 수 없습니다."
  }
}
---

지도 서비스의 두 서버가 작은 아이콘과 큰 지도 파일을 함께 보냅니다. 앞의 리버스 프록시가 서버 A와 B 중 하나를 골라 각 요청을 전달합니다. 두 서버의 가중치는 같고 모두 정상입니다.

NGINX의 기본 라운드 로빈 방식으로 A부터 차례로 네 건을 보내면 A, B, A, B 순서가 됩니다. 만약 첫째와 셋째가 큰 지도이고 나머지가 작은 아이콘이면 두 서버가 받은 요청 수는 같아도 처리할 양은 다릅니다.

아이콘 전송은 끝났고 두 지도 전송은 계속되고 있습니다. 전송마다 연결을 하나씩 쓰고 그 외의 연결은 없다고 합시다. 다음 차례는 A이지만 A에는 활성 연결이 두 개, B에는 하나도 없습니다.

최소 연결 방식은 이때 B를 고릅니다. 진행 중인 연결이 많은 곳에 새 요청을 더 얹지 않으려는 선택입니다. 다만 연결 하나가 얼마나 복잡한 작업을 수행하는지까지 알 수는 없습니다. 요청 수, 연결 수, 실제 처리 시간은 서로 다른 지표입니다.
