---
{
  "id": "vision-language-model",
  "name": "시각 언어 모델",
  "aliases": [
    "Vision Language Model",
    "VLM",
    "비전 언어 모델"
  ],
  "tags": [
    "멀티모달",
    "Qwen3-VL",
    "객체 환각"
  ],
  "domains": [
    "ai"
  ],
  "definition": "시각 언어 모델은 이미지의 특징과 언어 정보를 함께 처리해 사진에 관한 질문에 답하는 등의 작업을 수행하는 모델입니다.",
  "summary": "사진과 질문을 함께 보내면 모델은 질문에 필요한 시각 정보를 이용해 답을 만들 수 있습니다. 사진에서 확인한 사실과 흔히 함께 등장해서 추측한 내용을 구분해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "language-model"
    },
    {
      "type": "related",
      "id": "hallucination"
    },
    {
      "type": "related",
      "id": "model-card"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Qwen · Qwen3-VL-8B-Instruct",
      "url": "https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct",
      "checked": "2026-12-12",
      "scope": "Transformers 사용 예시의 이미지와 텍스트가 함께 담긴 메시지, 텍스트 출력"
    },
    {
      "title": "Li 외 · Evaluating Object Hallucination in Large Vision-Language Models",
      "url": "https://arxiv.org/abs/2305.10355",
      "checked": "2026-12-12",
      "scope": "초록의 이미지에 없는 대상을 언급하는 현상과 평가 문제"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "책상 사진에 책 두 권은 온전히 보이지만 책상 오른쪽은 잘렸습니다. 모델이 ‘사진에 책 두 권과 연필이 보입니다’라고 했고, 보이는 범위에 연필은 없습니다. 무엇을 정정해야 하며 책상 전체에 대해서는 무엇을 말할 수 없나요?",
    "answer": "사진에서 책 두 권은 확인되고 연필은 확인되지 않습니다. 연필이 보인다는 말은 정정해야 합니다. 잘린 부분까지 포함해 책이 두 권뿐이라거나 연필이 전혀 없다고 단정할 수도 없습니다."
  }
}
---

모니터 옆에 키보드가 놓인 사진을 보고 주변 기기 목록을 만들고 싶습니다. 텍스트로 ‘사진 속 기기는 무엇인가요?’만 보내면 모델이 실제 배치를 알아낼 단서가 빠집니다.

Qwen3-VL-8B-Instruct의 사용 예시에서는 한 사용자 메시지에 이미지와 글을 함께 넣습니다. 화면에서 무엇을 셀지 질문으로 알려 주고, 이미지는 실제로 보이는 물체를 판단할 근거로 제공합니다.

모델이 ‘모니터, 키보드, 마우스’라고 답했다고 합시다. 키보드 옆에 마우스가 흔히 놓여도 사진에 담겼다는 증거는 없습니다. 이미지에 없는 물체를 있다고 설명하는 현상을 객체 환각이라고 합니다.

목록을 검토할 때는 각 물체가 보이는 위치를 원본과 대조합니다. 책상 일부가 화면 밖이라면 ‘사진 안에서는 마우스를 확인할 수 없다’가 관찰 범위에 맞는 표현입니다. 책상에 마우스가 없다는 결론은 범위가 더 넓습니다.
