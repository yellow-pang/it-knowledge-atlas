---
{
  "id": "chat-template",
  "name": "대화 서식",
  "aliases": [
    "Chat Template",
    "채팅 템플릿",
    "대화 템플릿"
  ],
  "tags": [
    "제어 토큰",
    "Transformers",
    "응답 시작"
  ],
  "domains": [
    "ai"
  ],
  "definition": "대화 서식은 누가 어떤 말을 했는지 표시한 메시지 목록을 모델이 읽을 수 있는 하나의 토큰 열로 바꾸는 규칙입니다.",
  "summary": "사용자가 쓴 질문과 도우미가 쓴 답을 구분하려면 발화 순서와 역할을 알려 주어야 합니다. 똑같은 대화라도 모델이 학습할 때 쓴 표시에 맞춰 입력하는 방법이 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "tokenization"
    },
    {
      "type": "related",
      "id": "inference-server"
    },
    {
      "type": "related",
      "id": "prompt-engineering"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face Transformers · Chat templates",
      "url": "https://huggingface.co/docs/transformers/en/chat_templating",
      "checked": "2026-12-12",
      "scope": "Mistral과 Zephyr의 제어 토큰, add_generation_prompt 절의 응답 시작 표시"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "모델 A는 질문 앞뒤에 경계 표시를 두고 모델 B는 화자마다 역할 표시를 붙이는 방식으로 학습했습니다. A용으로 변환한 대화를 B에 그대로 보내면 어떤 문제가 생길 수 있나요? 어떤 자료를 보관하면 좋을까요?",
    "answer": "B가 질문의 끝이나 답을 시작할 위치를 구별하기 어려울 수 있습니다. 원래 메시지의 역할·내용·순서를 보관하고 B의 서식을 적용해 입력을 다시 만듭니다."
  }
}
---

도우미가 ‘어떤 주제의 책을 찾으세요?’라고 했고 사용자가 ‘자료구조요’라고 답했습니다. 이 두 문장만 이어 붙이면 어느 쪽이 다음 말을 해야 할까요?

앱은 두 문장을 각각 도우미와 사용자 역할이 붙은 메시지로 보관합니다. 모델에 전달할 때는 역할이나 문장의 경계를 나타내는 특별한 토큰을 끼워 넣습니다. 이런 표시를 제어 토큰이라고 합니다.

Transformers 문서에서 Mistral-7B-Instruct는 사용자 발화의 시작과 끝을 감쌉니다. Zephyr는 사용자와 도우미에 서로 다른 역할 표시를 붙입니다. 같은 메시지 목록에서 서로 다른 입력이 만들어집니다.

어떤 모델은 마지막에 도우미의 발화가 시작된다는 표시도 필요합니다. 이때 서식에 맞춰 시작 표시를 추가하면 모델은 사용자 문장을 더 이어 쓰는 대신 답을 시작할 단서를 얻습니다.

모델을 바꾼 뒤 답이 자꾸 질문처럼 이어진다면 원래 메시지와 서식을 거친 입력을 나란히 봅니다. 역할을 제대로 적었어도 이전 모델의 제어 토큰을 붙인 채로 보냈을 수 있습니다.
