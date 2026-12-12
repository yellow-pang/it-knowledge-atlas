---
{
  "id": "model-revision",
  "name": "Transformers 모델 버전 고정",
  "aliases": [
    "허깅페이스",
    "Hugging Face Transformers",
    "from_pretrained",
    "revision"
  ],
  "tags": [
    "2026 기술 실습",
    "추론 실습",
    "Star 실습",
    "스타 실습",
    "Transformers",
    "huggingface/transformers"
  ],
  "domains": [
    "ai"
  ],
  "definition": "모델 버전 고정은 저장소 이름에 더해 특정 시점의 파일을 가리키는 식별자를 기록하고 다시 사용하는 방법입니다.",
  "summary": "모델 저장소의 main은 새 변경을 따라갑니다. 실험을 재현하려면 처음 받은 파일의 커밋 ID를 실행 기록에 함께 적습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "model-card"
    },
    {
      "type": "prerequisite",
      "id": "git-commit"
    },
    {
      "type": "related",
      "id": "qwen4-components"
    },
    {
      "type": "related",
      "id": "chat-template"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Transformers · Models",
      "url": "https://huggingface.co/docs/transformers/en/main_classes/model",
      "checked": "2026-12-12",
      "scope": "from_pretrained의 revision 기본값 main과 브랜치, 태그, 커밋 ID 지정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지난주 실험을 재현할 때 저장소 이름과 main만 적어 놓으면 무엇이 빠질까요? 출력이 달라졌을 때 추가로 확인할 두 가지는요?",
    "answer": "당시 main이 가리키던 커밋 ID가 빠집니다. 모델과 토크나이저의 버전을 확인하고 대화 형식과 생성 설정도 대조합니다."
  }
}
---

월요일에는 같은 질문에 20단어로 답했고 금요일에는 40단어로 답했습니다. 두 번 다 같은 모델 이름을 사용했습니다. 이 정보만으로 모델이 바뀌었는지는 알 수 없습니다.

Hugging Face Transformers에서 from_pretrained로 원격 모델을 불러올 때 revision의 기본값은 main입니다. main이 월요일에 A, 금요일에 B를 가리킨다면 새로 조회한 버전이 달라질 수 있습니다.

월요일의 전체 커밋 ID를 기록했다면 revision에 그 값을 지정해 당시 파일을 요청할 수 있습니다. 토크나이저를 따로 불러왔다면 그쪽 버전도 기록합니다.

버전을 고정해도 매번 똑같은 문장을 받는다고 보장할 수 없습니다. 먼저 입력 문장, 대화 형식과 생성 설정을 맞추고 같은 질문을 반복해 차이가 얼마나 나는지 살펴보세요.
