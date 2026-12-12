---
{
  "id": "llama-bench-stages",
  "name": "llama.cpp의 입력 처리와 토큰 생성 측정",
  "aliases": [
    "llama-bench",
    "prompt processing",
    "text generation"
  ],
  "tags": [
    "2026 기술 실습",
    "추론 실습",
    "Star 실습",
    "스타 실습",
    "llama.cpp",
    "ggml-org/llama.cpp"
  ],
  "domains": [
    "ai"
  ],
  "definition": "추론 속도를 잴 때는 주어진 문장을 읽는 단계와 답의 토큰을 차례로 만드는 단계를 나누어 측정할 수 있습니다.",
  "summary": "긴 글을 요약할 때와 짧은 질문에 긴 답을 만들 때는 시간이 많이 드는 단계가 달라집니다. 초당 토큰 수 옆에 측정 단계를 적어 보세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "local-inference"
    },
    {
      "type": "related",
      "id": "continuous-batching"
    },
    {
      "type": "related",
      "id": "model-revision"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "llama.cpp · llama-bench",
      "url": "https://github.com/ggml-org/llama.cpp/blob/master/tools/llama-bench/README.md",
      "checked": "2026-12-12",
      "scope": "pp, tg, pg 시험의 구분과 입력·생성 길이, 초기 문맥 깊이 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "입력은 초당 500토큰, 생성은 초당 25토큰입니다. 입력 1,000개와 출력 150개를 순서대로 처리한다면 어느 단계를 먼저 개선할까요?",
    "answer": "입력은 2초, 생성은 6초입니다. 생성에 시간이 더 들어 tg 결과부터 확인합니다. 실제 합계는 대기 시간 등으로 달라질 수 있습니다."
  }
}
---

입력 처리량은 초당 500토큰, 생성 처리량은 초당 25토큰인 가상의 기기가 있습니다. 매번 처리량이 일정하고 두 단계가 순서대로 실행된다고 가정합니다.

입력 2,000토큰을 읽고 50토큰을 만든다면 각각 4초, 2초입니다. 반대로 입력 100토큰에 답을 200토큰으로 늘리면 0.2초와 8초가 걸립니다. 두 번째 상황에서는 읽기 속도만 높여도 얻을 수 있는 이득이 작습니다.

llama.cpp의 llama-bench에서 pp는 입력 처리, tg는 생성, pg는 두 단계를 이어서 재는 시험입니다. 결과를 비교할 때는 모델 파일, 기기, 입력과 생성 길이, 미리 채운 문맥의 양을 맞춰야 합니다.

이 예시는 단계별 시간을 추정하기 위한 산수입니다. 서버 대기나 통신을 포함한 사용자의 실제 대기 시간은 별도로 재야 합니다.
