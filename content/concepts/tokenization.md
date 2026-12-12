---
{
  "id": "tokenization",
  "name": "토큰화",
  "aliases": [
    "Tokenization",
    "Tokenizer",
    "토크나이저",
    "토큰 분할"
  ],
  "tags": [
    "어휘 목록",
    "토큰 ID",
    "부분 단어"
  ],
  "domains": [
    "ai"
  ],
  "definition": "토큰화는 글을 모델이 처리할 단위인 토큰으로 나누는 과정입니다.",
  "summary": "모델에 맞는 토크나이저는 정해진 규칙으로 글을 나눈 뒤 어휘 목록에서 각 조각의 번호를 찾습니다. 한 단어를 통째로 쓸지 더 작게 나눌지에 따라 같은 글의 토큰 수도 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "language-model"
    },
    {
      "type": "related",
      "id": "dictionary"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face LLM Course · Tokenizers",
      "url": "https://huggingface.co/learn/llm-course/chapter2/4",
      "checked": "2026-12-12",
      "scope": "Subword tokenization, Encoding, From tokens to input IDs에서 분할 규칙과 학습 때 사용한 어휘 목록의 역할"
    },
    {
      "title": "OpenAI Cookbook · How to count tokens with Tiktoken",
      "url": "https://developers.openai.com/cookbook/examples/how_to_count_tokens_with_tiktoken",
      "checked": "2026-12-12",
      "scope": "5절 Comparing encodings에서 공백을 포함한 덧셈식의 r50k_base와 cl100k_base 토큰 수 대조"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "가상 토크나이저 A는 ‘도서관’을 한 조각으로, B는 ‘도서’와 ‘관’으로 나눕니다. 둘 다 ‘에’를 따로 떼고 다른 토큰은 추가하지 않습니다. ‘도서관에’는 각각 몇 토큰이며 글자 수만으로 알 수 없는 이유는 무엇인가요?",
    "answer": "A는 ‘도서관’과 ‘에’로 2개, B는 ‘도서’, ‘관’, ‘에’로 3개입니다. 글자는 네 개로 같아도 토크나이저의 어휘 목록과 분할 규칙이 다릅니다."
  }
}
---

‘도서관에’는 띄어쓰기 없이 네 글자로 이어져 있습니다. 두 가지 가상 토크나이저가 이를 어떻게 나누는지 살펴봅시다. 문장 시작과 끝을 표시하는 별도 토큰은 넣지 않습니다.

A는 ‘도서관’과 ‘에’로 나눕니다. 어휘 목록에서 ‘도서관’의 번호가 17이고 ‘에’가 4라면 모델에 보낼 번호는 [17, 4]입니다. 토큰 번호를 토큰 ID라고 부릅니다. 번호가 두 개이므로 2토큰입니다.

B는 ‘도서’, ‘관’, ‘에’로 나눕니다. B의 어휘 목록에서 각각 6, 9, 2라면 [6, 9, 2]가 되어 3토큰입니다. ‘에’처럼 똑같은 조각도 번호가 달라질 수 있으니 모델이 학습할 때 사용한 어휘 목록에 맞춰야 합니다.

공백 처리도 차이를 만듭니다. OpenAI의 tiktoken 문서에서 ‘2 + 2 = 4’는 r50k_base로 5토큰, cl100k_base로 7토큰입니다. 뒤의 두 숫자 앞에 있는 공백을 각각 숫자와 묶었는지, 따로 한 조각씩 셌는지가 두 토큰 차이를 만듭니다.
