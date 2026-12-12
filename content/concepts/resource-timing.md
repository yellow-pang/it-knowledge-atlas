---
{
  "id": "resource-timing",
  "name": "리소스별 요청 시간",
  "aliases": [
    "Resource Timing"
  ],
  "tags": [
    "웹 성능"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "리소스 타이밍은 브라우저가 개별 자원을 가져오는 여러 단계의 시각과 전송 관련 정보를 기록한 것입니다.",
  "summary": "요청 시작, 응답 시작, 응답 끝의 간격을 나누어 봅니다. 캐시나 출처에 따른 정보 공개 제한도 해석에 영향을 줍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "performance-clock"
    },
    {
      "type": "related",
      "id": "fetch-status"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PerformanceResourceTiming - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming",
      "checked": "2026-12-12",
      "scope": "자원 요청의 단계와 시간 공개 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "응답 끝이 570, 응답 시작이 550입니다. 이 차이가 이미지가 화면에 보이기까지 걸린 총시간일까요?",
    "answer": "20밀리초는 응답 시작부터 끝까지의 구간입니다. 그 전의 요청 대기나 이후 그림 해석과 화면 표시까지 포함하지 않습니다."
  }
}
---

같은 출처의 사진을 불러온 기록에서 requestStart가 120, responseStart가 300, responseEnd가 340밀리초입니다. 요청을 보낸 뒤 첫 응답까지 약 180밀리초, 이후 수신 종료까지 약 40밀리초가 걸렸습니다.

180밀리초에는 서버 처리뿐 아니라 왕복 전송 등도 포함됩니다. 파일 용량을 줄였는데도 앞 구간이 길다면 그 구간을 따로 살펴야 합니다.

다른 출처의 파일은 Timing-Allow-Origin 설정에 따라 세부 시각이 0으로 가려질 수 있습니다. 기록에 0이 보이더라도 단계가 즉시 끝났다고 결론 내리기 전에 어떤 값까지 공개되는지 확인합니다.
