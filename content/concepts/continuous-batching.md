---
{
  "id": "continuous-batching",
  "name": "연속 배치 처리",
  "aliases": [
    "Continuous Batching",
    "동적 배치 구성",
    "연속 배칭"
  ],
  "tags": [
    "Transformers",
    "추론 처리량",
    "요청 대기"
  ],
  "domains": [
    "ai"
  ],
  "definition": "연속 배치 처리는 언어 모델이 출력을 생성하는 도중에도 끝난 요청을 빼고 새 요청을 넣어 함께 계산할 묶음을 갱신하는 방식입니다.",
  "summary": "한 줄 요약과 긴 해설을 같이 처리하면 요약 쪽이 먼저 끝날 수 있습니다. 빈자리에 대기 중인 요청을 넣으면 긴 해설이 끝날 때까지 다른 사용자를 기다리게 할 필요가 줄어듭니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "inference-server"
    },
    {
      "type": "related",
      "id": "kv-cache"
    },
    {
      "type": "compare",
      "id": "mini-batch"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face Transformers · Continuous batching",
      "url": "https://huggingface.co/docs/transformers/en/continuous_batching",
      "checked": "2026-12-12",
      "scope": "ContinuousBatchingManager의 생성 단계별 요청 교체와 Batch and scheduling limits의 캐시 여유 조건"
    },
    {
      "title": "vllm-project/vllm · README",
      "url": "https://github.com/vllm-project/vllm",
      "checked": "2026-12-12",
      "scope": "지원 기능 목록의 연속 배치와 접두부 캐싱"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 요청을 함께 처리하는 서버에서 A는 3단계, B는 9단계에 끝납니다. C는 처음부터 대기 중입니다. 매 단계가 끝날 때 빈자리가 생기면 바로 채울 수 있습니다. 고정 묶음과 연속 배치에서 각각 C는 몇 단계부터 참여하나요? 실제 서버에서 더 기다릴 이유 한 가지는 무엇인가요?",
    "answer": "고정 묶음은 B까지 끝난 10단계부터, 연속 배치는 A가 빠진 4단계부터 C를 넣습니다. 실제로는 C의 입력을 처리할 토큰 예산이나 키·값 캐시 공간이 부족해 참여가 늦어질 수 있습니다."
  }
}
---

서버가 두 요청을 한 묶음으로 계산합니다. A는 제목만 쓰면 되어 두 단계 만에 끝나고 B는 해설을 쓰느라 여섯 단계가 걸립니다. C가 뒤에서 기다리고 있습니다.

묶음을 고정하면 A가 끝나도 B가 마칠 때까지 새 묶음을 시작하지 않습니다. 첫 두 단계는 A와 B가 함께 계산하고 다음 네 단계에서는 비어 있는 A 자리를 C가 쓰지 못합니다.

vLLM과 Transformers는 연속 배치를 지원합니다. Transformers의 연속 배치 관리자는 생성 단계마다 끝난 요청을 확인합니다. 자원에 여유가 있다면 세 번째 단계에는 B와 C가 함께 참여할 수 있습니다. C가 시작을 기다리는 단계가 네 번 줄어듭니다.

실제 서버에서는 새 입력을 읽고 중간 계산을 저장할 공간도 필요합니다. 이미 진행 중인 긴 답들이 캐시를 대부분 쓰고 있다면 새 요청을 잠시 보류합니다. 단계 수만으로 각 요청의 응답 시간을 초 단위로 예측할 수는 없습니다.
