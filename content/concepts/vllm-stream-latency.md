---
{
  "id": "vllm-stream-latency",
  "name": "vLLM 첫 응답 시간과 출력 토큰 간격",
  "aliases": [
    "TTFT",
    "TPOT",
    "Time to first token"
  ],
  "tags": [
    "2026 기술 실습",
    "추론 실습",
    "Star 실습",
    "스타 실습",
    "vLLM",
    "vllm-project/vllm"
  ],
  "domains": [
    "ai"
  ],
  "definition": "스트리밍 지연은 요청 후 첫 출력이 올 때까지의 시간과 그 뒤 출력 토큰 하나에 걸리는 평균 시간으로 나누어 볼 수 있습니다.",
  "summary": "답이 금방 시작해도 끝까지 오래 걸릴 수 있습니다. vLLM의 측정값을 읽을 때는 첫 출력까지의 시간과 나머지 시간을 구분하세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "response-streaming"
    },
    {
      "type": "compare",
      "id": "llama-bench-stages"
    },
    {
      "type": "related",
      "id": "service-level-indicator"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "vLLM · Benchmark CLI",
      "url": "https://docs.vllm.ai/en/latest/benchmarking/cli/",
      "checked": "2026-12-12",
      "scope": "스트리밍 TTFT 정의와 첫 토큰을 제외하는 요청별 TPOT 계산식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "첫 출력은 1초, 완료는 4초이고 출력은 7토큰입니다. TTFT와 TPOT는 얼마이며 왜 7로 나누지 않을까요?",
    "answer": "TTFT는 1초, TPOT는 (4−1) ÷ (7−1) = 0.5초입니다. 이미 첫 토큰이 온 뒤에 남은 간격은 6개입니다."
  }
}
---

요청한 뒤 0.8초에 첫 토큰이 보이고 2.8초에 11번째 토큰과 함께 응답이 끝났다고 합시다. 처음 기다린 시간인 TTFT는 0.8초입니다.

vLLM의 서버 벤치마크에서 요청별 TPOT는 전체 시간에서 TTFT를 뺀 뒤 출력 토큰 수에서 하나를 뺀 값으로 나눕니다. 첫 번째부터 열한 번째 사이의 간격은 열 개이므로 2초를 10으로 나눈 0.2초입니다.

토큰 한 개만 온 응답은 다음 토큰까지의 간격이 없습니다. 이때 분모가 0인 식을 그대로 쓸 수 없습니다. 한꺼번에 여러 토큰이 도착할 수도 있어 평균 간격만으로 화면이 매끄러웠다고 판단하기도 어렵습니다.

요청 길이와 동시에 접속한 수를 맞춰 비교해 보세요. 첫 출력만 늦어졌다면 서버 대기와 입력 처리부터 점검하고, 이후 간격이 커졌다면 생성 단계와 전송 방식도 살펴봅니다.
