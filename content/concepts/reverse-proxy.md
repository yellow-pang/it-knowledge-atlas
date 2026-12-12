---
{
  "id": "reverse-proxy",
  "name": "리버스 프록시",
  "aliases": [
    "Reverse Proxy",
    "역방향 프록시",
    "리버스프록시",
    "역프록시"
  ],
  "tags": [
    "NGINX",
    "proxy_pass",
    "요청 경로",
    "부하 분산"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "리버스 프록시는 서비스 앞에서 사용자의 요청을 받아 내부 서버로 전달하고 그 응답을 사용자에게 돌려주는 서버입니다.",
  "summary": "서비스 주소 하나로 학습 화면과 복습 저장 기능을 제공할 수 있습니다. 앞에서 요청 경로를 보고 담당 서버를 고르기 때문에 브라우저는 내부 서버의 주소를 몰라도 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "http-message"
    },
    {
      "type": "related",
      "id": "web-url"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NGINX Open Source · README",
      "url": "https://github.com/nginx/nginx",
      "checked": "2026-12-12",
      "scope": "NGINX의 웹 서버·리버스 프록시 역할과 공식 문서 연결"
    },
    {
      "title": "NGINX · Beginner’s Guide",
      "url": "https://nginx.org/en/docs/beginners_guide.html",
      "checked": "2026-12-12",
      "scope": "Setting Up a Simple Proxy Server 절의 요청 전달과 응답 반환"
    },
    {
      "title": "NGINX · ngx_http_proxy_module",
      "url": "https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass",
      "checked": "2026-12-12",
      "scope": "proxy_pass에서 일반 접두 경로를 유지하거나 지정 경로로 치환하는 조건"
    },
    {
      "title": "NGINX · Using nginx as HTTP load balancer",
      "url": "https://nginx.org/en/docs/http/load_balancing.html",
      "checked": "2026-12-12",
      "scope": "기본 부하 분산 예제의 서버 그룹과 proxy_pass"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "NGINX가 /api/로 시작하는 요청을 저장 서버에 전달하고 나머지는 화면 서버에 보냅니다. /api/를 /로 바꿔 전달한다면 /api/reviews는 어느 서버의 어떤 경로에 도착하며 응답은 어떻게 돌아올까요?",
    "answer": "저장 서버의 /reviews에 도착합니다. 저장 서버가 NGINX에 응답하면 NGINX가 브라우저에 돌려줍니다."
  }
}
---

브라우저가 학습 사이트에 /today를 요청합니다. 사이트 앞의 NGINX는 /api/로 시작하는 요청만 저장 서버에 보내고 나머지는 화면 서버에 보냅니다. 따라서 /today는 화면 서버가 처리합니다.

오늘 화면에서 복습 결과를 저장하면 브라우저가 같은 사이트의 /api/reviews로 요청을 보냅니다. NGINX가 저장 서버에 요청을 전달하고 응답을 받아 브라우저에 돌려줍니다. 브라우저가 저장 서버로 다시 접속할 필요는 없습니다.

어느 서버로 보낼지와 그 서버에 어떤 경로를 보낼지는 따로 정합니다. NGINX에서 /api/라는 접두 경로로 요청을 고르고, 전달 설정인 proxy_pass에는 서버 주소만 적고 경로를 생략하면 원래 경로 /api/reviews가 그대로 갑니다.

같은 조건에서 서버 주소 뒤에 경로 /를 지정하면 앞의 /api/ 부분이 /로 바뀌어 /reviews가 갑니다. 저장 서버가 /reviews만 처리한다면 앞의 설정에서는 담당 서버를 맞게 골라도 필요한 경로를 찾지 못할 수 있습니다.

저장 서버가 세 대라면 어떻게 할까요? NGINX는 한 대에 요청을 전달할 수도 있고, 세 대를 한 그룹으로 묶고 그중 한 대를 골라 전달할 수도 있습니다. 앞에서 요청과 응답을 중계하는 역할에 여러 서버로 일을 나누는 부하 분산 역할을 더한 예입니다.
