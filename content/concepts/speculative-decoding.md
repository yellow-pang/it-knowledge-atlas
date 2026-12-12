---
{
  "id": "speculative-decoding",
  "name": "추측 디코딩",
  "aliases": [
    "Speculative Decoding",
    "추측적 디코딩",
    "보조 모델 생성"
  ],
  "tags": [
    "초안 모델",
    "토큰 검증",
    "생성 지연"
  ],
  "domains": [
    "ai"
  ],
  "definition": "추측 디코딩은 가벼운 방법으로 다음 토큰 여러 개를 미리 제안하고 주 모델이 한 번에 검사해 확정하는 생성 방식입니다.",
  "summary": "작은 모델이 쓴 초안을 주 모델이 앞에서부터 많이 받아들일수록 주 모델의 비싼 계산을 여러 번 반복할 필요가 줄어듭니다. 자주 틀리면 초안을 만드는 비용 때문에 이점이 작아집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "next-token-probability"
    },
    {
      "type": "related",
      "id": "token-sampling"
    },
    {
      "type": "related",
      "id": "inference-server"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face Transformers · Assisted decoding",
      "url": "https://huggingface.co/docs/transformers/en/assisted_decoding",
      "checked": "2026-12-12",
      "scope": "Speculative decoding의 보조 모델 후보 작성과 한 번의 주 모델 검증, 표준 방식의 분포 보존"
    },
    {
      "title": "Leviathan 외 · Fast Inference from Transformers via Speculative Decoding",
      "url": "https://arxiv.org/abs/2211.17192",
      "checked": "2026-12-12",
      "scope": "초록의 저비용 근사 모델을 이용한 후보 생성과 목표 분포 유지"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "매번 가장 확률이 높은 토큰을 고르는 주 모델과 보조 모델이 있습니다. 보조 모델은 A, B, C를 썼지만 주 모델은 첫 위치에서 A, A 다음에는 D를 고릅니다. 지금 확정할 수 있는 두 토큰은 무엇이며 C를 그대로 받아들이지 못하는 이유는 무엇인가요?",
    "answer": "A와 D를 확정합니다. C는 A와 B가 앞에 있다고 가정한 후보입니다. 앞부분이 A와 D로 바뀌었으므로 그 문맥에서 뒤를 다시 판단해야 합니다."
  }
}
---

학생의 답안에서 항목 번호를 반복해 붙이는 작업처럼 다음 몇 토큰을 짐작하기 쉬운 구간이 있습니다. 비싼 주 모델을 토큰마다 한 번씩 실행하는 대신 작은 보조 모델이 먼저 후보를 써 봅니다.

설명을 위해 두 모델 모두 가장 확률이 높은 토큰을 택한다고 합시다. 보조 모델은 A, B, C, D를 제안합니다. 주 모델은 이 초안을 입력으로 받아 여러 위치에서 어떤 토큰을 고를지 한 번의 계산으로 구합니다.

A와 B는 일치하지만 세 번째에서 주 모델이 X를 고르면 A, B, X까지만 확정합니다. D는 C가 앞에 있을 때의 제안이므로 X 뒤에도 맞을지는 새로 확인합니다.

확률에 따라 뽑는 경우에는 단순히 두 토큰이 같은지 보는 것과 다른 채택·보정 규칙이 필요합니다. 표준 추측 디코딩의 목표는 주 모델의 출력 확률 분포를 유지하는 것입니다. 초안 검사는 답에 담긴 사실까지 대조하는 절차와는 다릅니다.
