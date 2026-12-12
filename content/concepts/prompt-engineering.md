---
{
  "id": "prompt-engineering",
  "name": "프롬프트 엔지니어링",
  "aliases": [
    "Prompt Engineering",
    "프롬프트 설계",
    "프롬프트엔지니어링"
  ],
  "tags": [
    "지시문",
    "출력 형식",
    "근거 확인"
  ],
  "domains": [
    "ai"
  ],
  "definition": "프롬프트 엔지니어링은 언어 모델이 원하는 작업을 하도록 지시와 참고 자료를 구성하고 결과를 살펴 입력을 개선하는 과정입니다.",
  "summary": "‘다시 보내도 될까’라는 질문에 어떤 자료를 근거로 삼을지, 무엇을 답할지, 판단할 근거가 없으면 어떻게 할지를 덧붙입니다. 자료가 충분할 때와 부족할 때를 모두 시험해 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "context-window"
    },
    {
      "type": "related",
      "id": "retrieval-augmented-generation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenAI API · Prompt engineering",
      "url": "https://developers.openai.com/api/docs/guides/prompt-engineering",
      "checked": "2026-12-12",
      "scope": "Message formatting 절의 지시·예시·참고 자료 구분, Markdown 제목이나 XML 태그로 경계를 표시하는 방법"
    },
    {
      "title": "Ragas · Faithfulness",
      "url": "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/",
      "checked": "2026-12-12",
      "scope": "답변을 개별 주장으로 나눈 뒤 검색된 자료가 각 주장을 뒷받침하는지 대조하는 절차"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "가상 서비스 안내문 A에는 ‘같은 번호와 같은 평가를 재전송하면 이력을 추가하지 않는다’고 적혀 있습니다. B에는 문의처만 있습니다. 중복 저장 여부를 묻는 지시문에 어떤 근거와 출력 규칙을 넣고, A와 B에서 각각 어떤 답을 기대할까요?",
    "answer": "제공한 안내문만 보고 결론과 근거를 쓰되 조건이 없으면 판단할 수 없다고 답하게 합니다. A에서는 번호와 평가가 모두 같으면 이력이 늘지 않는다고 답하고, B에서는 중복 처리 규칙을 확인할 수 없다고 답해야 합니다."
  }
}
---

언어 모델에 작업을 맡기기 위해 보내는 입력을 프롬프트라고 합니다. ‘다시 보내도 될까’라고만 하면 무엇을 보내려는지, 무엇이 걱정인지, 어느 서비스의 규칙을 따라야 하는지 빠져 있습니다.

다음처럼 작업과 근거의 범위를 구체적으로 적어 봅시다. ‘아래 안내문만 읽고 복습 평가를 재전송하면 이력이 늘어나는지 답하세요. 첫 줄에 결론을, 둘째 줄에 판단에 쓴 조건을 적으세요. 안내문에 규칙이 없으면 판단할 수 없다고 쓰고 어떤 정보가 부족한지 밝히세요.’

이제 ‘안내문’이라는 제목 아래 참고할 원문을 따로 붙입니다. 첫 번째 원문에는 같은 번호와 같은 평가로 재전송하면 이력을 추가하지 않는다고 적혀 있습니다. 답에서 두 조건과 그 결과를 확인합니다.

두 번째 원문에는 문의처만 남깁니다. 이번에는 모델이 ‘판단할 수 없습니다. 중복 처리 규칙이 없습니다’처럼 정보 부족을 밝히는지 봅니다. 두 경우 모두 줄 수를 지켰어도 매번 같은 결론을 내린다면 지시문을 고쳐 다시 비교할 이유가 있습니다.
