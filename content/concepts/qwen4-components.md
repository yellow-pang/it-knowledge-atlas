---
{
  "id": "qwen4-components",
  "name": "Qwen4의 모델 이름과 구성별 매개변수",
  "aliases": [
    "Qwen4",
    "Qwen4-35B-A3B",
    "Qwen 4",
    "큐원 4",
    "다중 토큰 예측"
  ],
  "tags": [
    "2026 기술 실습",
    "모델 카드 실습"
  ],
  "domains": [
    "ai"
  ],
  "definition": "모델 이름의 숫자를 해석할 때는 기본 모델과 별도로 집계한 구성 요소를 구분해야 합니다.",
  "summary": "Qwen4-35B-A3B에는 35B와 3B 외에 따로 표시된 숫자가 있습니다. 3B를 35B에 더하면 이미 센 부분을 두 번 세게 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "deepseek-v4-active"
    },
    {
      "type": "related",
      "id": "speculative-decoding"
    },
    {
      "type": "related",
      "id": "embedding"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Qwen · Qwen4-35B-A3B 모델 카드",
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "checked": "2026-12-12",
      "scope": "Model Overview의 언어 모델 35B·활성 3B와 별도 n-gram 임베딩 20B·MTP 2B, 2026-12-07 모듈 갱신 공지"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "Qwen4 카드에서 35 + 3 + 20 + 2를 계산한 기록을 어떻게 고칠까요? 같은 이름으로 속도를 비교할 때 더 남길 정보는 무엇인가요?",
    "answer": "3B는 35B 안의 활성분이라 빼고 표시된 세 항목의 합을 약 57B로 적습니다. MTP 갱신 여부를 구별할 파일 버전과 실행 조건도 기록합니다."
  }
}
---

한 사람은 모델 이름을 보고 35B라고 적고 다른 사람은 모델 카드의 항목을 더해 57B라고 적었습니다. 두 사람이 어디까지 세었는지 확인해 봅시다.

Qwen4-35B-A3B의 언어 모델 설명에는 35B 가운데 3B가 활성화된다고 적혀 있습니다. 여기에 연속된 토큰 묶음을 표현하는 n-gram 임베딩 20B와 여러 토큰을 예측하는 MTP 모듈 2B가 별도로 기재돼 있습니다.

명시된 세 항목을 단순 합산하면 35 + 20 + 2 = 57B입니다. 이 계산은 반올림된 항목의 합입니다. 실제 배포 파일 크기나 매 순간 수행한 연산 수를 알려 주지는 않습니다.

2026년 12월 7일 공지에는 주 가중치를 그대로 두고 MTP 모듈을 갱신했다고 적혀 있습니다. 처리 속도를 비교한다면 이름과 함께 어떤 시점의 파일을 사용했는지도 남기세요.
