---
{
  "id": "transformer",
  "name": "트랜스포머",
  "aliases": [
    "Transformer",
    "Transformer Architecture",
    "트랜스포머 구조"
  ],
  "tags": [
    "인코더",
    "디코더",
    "위치 정보"
  ],
  "domains": [
    "ai"
  ],
  "definition": "트랜스포머는 어텐션으로 여러 위치의 정보를 모으고 각 위치에서 그 정보를 가공하는 층을 쌓은 신경망 구조입니다.",
  "summary": "번역에서는 원문을 읽는 인코더와 번역문을 이어 쓰는 디코더를 함께 쓸 수 있습니다. 같은 구조의 일부를 활용해 문장을 분류하거나 다음 토큰을 예측하는 모델도 만듭니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "attention"
    },
    {
      "type": "prerequisite",
      "id": "next-token-probability"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Vaswani 등 · Attention Is All You Need",
      "url": "https://arxiv.org/pdf/1706.03762",
      "checked": "2026-12-12",
      "scope": "3.1~3.5절의 인코더와 디코더, 위치별 변환, 원문 참조, 미래 토큰 가리기와 위치 정보"
    },
    {
      "title": "Hugging Face LLM Course · Transformer Architectures",
      "url": "https://huggingface.co/learn/llm-course/chapter1/6",
      "checked": "2026-12-12",
      "scope": "Encoder models, Decoder models, Sequence-to-sequence models에서 BERT·GPT·T5의 구조와 과제 예시"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "원문 ‘나는 책을 읽는다’를 ‘I read a book’으로 옮기는 인코더·디코더 방식입니다. ‘I read’까지 만든 뒤에는 원문과 번역문에서 각각 어디까지 볼 수 있나요? 학습할 때 번역문 뒷부분을 가리는 이유도 설명해 보세요.",
    "answer": "인코더가 처리한 원문 전체와 이미 만든 ‘I read’를 참고합니다. 다음에 올 ‘a’와 그 뒤 ‘book’은 실제 생성 시점에는 없으므로 학습할 때도 답을 미리 보지 못하게 가립니다."
  },
  "comparisonTable": {
    "caption": "구조에 따라 문맥을 쓰는 예",
    "columns": [
      "구성",
      "참고하는 범위",
      "과제 예"
    ],
    "rows": [
      [
        "인코더",
        "입력 양쪽 문맥",
        "주제 분류"
      ],
      [
        "디코더",
        "현재까지의 글",
        "이어 쓰기"
      ],
      [
        "인코더와 디코더",
        "원문과 지금까지 쓴 번역문",
        "번역"
      ]
    ]
  }
}
---

‘나는 책을 읽는다’를 영어로 번역해 봅시다. 처음 발표된 트랜스포머는 원문을 읽는 인코더와 그 결과를 참고해 번역문을 만드는 디코더로 구성됐습니다. 여기서는 영어의 각 단어를 한 토큰으로 가정합니다.

인코더는 원문의 토큰을 벡터로 바꾸고 순서를 구별할 수 있도록 위치 정보를 더합니다. 한 층에서는 셀프 어텐션으로 문장의 다른 위치에서 정보를 모읍니다. 이어 각 위치의 벡터에 같은 변환 규칙을 따로 적용합니다. 이런 층을 여러 번 거치면서 각 토큰에 주변 문맥이 반영됩니다.

디코더가 ‘I read’까지 만들었다고 합시다. 디코더는 이 두 단어 사이의 관계를 살피고, 별도의 어텐션으로 인코더가 처리한 원문 전체도 참고합니다. 그 결과로 다음 토큰의 확률을 구합니다. ‘a’를 선택하면 ‘I read a’에서 다시 다음을 예측합니다.

연습할 때는 정답 문장 전체가 있어도 ‘a’를 예측하는 자리에서 ‘a book’을 보지 못하게 가립니다. 실제로 번역문을 쓸 때 이용할 수 있는 단서만 주기 위해서입니다.

트랜스포머의 두 부분을 늘 함께 쓰지는 않습니다. BERT처럼 인코더를 이용해 글의 주제를 분류하거나, GPT처럼 디코더만으로 글을 이어 쓰는 모델도 있습니다.
