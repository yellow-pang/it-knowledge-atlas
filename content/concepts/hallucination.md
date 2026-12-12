---
{
  "id": "hallucination",
  "name": "언어 모델의 환각",
  "aliases": [
    "Hallucination",
    "AI 환각",
    "환각",
    "할루시네이션"
  ],
  "tags": [
    "사실 확인",
    "근거 대조",
    "불확실성"
  ],
  "domains": [
    "ai"
  ],
  "definition": "언어 모델의 환각은 모델이 사실과 다른 내용을 그럴듯하게 만들어 내는 현상입니다.",
  "summary": "답변에 인용 표시가 있어도 세부 조건이나 숫자가 틀릴 수 있습니다. 한 문장을 여러 주장으로 나눈 뒤 근거와 일치하는지, 서로 모순되는지, 자료만으로 알 수 없는지 확인하세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "next-token-probability"
    },
    {
      "type": "related",
      "id": "retrieval-augmented-generation"
    },
    {
      "type": "related",
      "id": "prompt-engineering"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenAI · Why language models hallucinate",
      "url": "https://openai.com/index/why-language-models-hallucinate/",
      "checked": "2026-12-12",
      "scope": "What are hallucinations?와 How hallucinations originate from next-word prediction 절의 그럴듯한 거짓 진술과 불확실한 답의 처리"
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
    "question": "가상 서비스의 실제 규칙은 ‘요청 번호와 평가가 모두 같을 때만 기존 결과를 돌려준다’입니다. 답변은 ‘평가가 달라도 번호만 같으면 기존 결과를 돌려주며 번호는 24시간 유효하다’입니다. 어느 주장이 틀렸고 무엇은 이 자료로 판단할 수 없나요?",
    "answer": "평가가 달라도 된다는 주장은 두 조건이 모두 필요하다는 규칙과 모순됩니다. 번호의 유효 기간은 자료에 없으므로 24시간이라는 수치는 확인할 수 없습니다. 별도 근거가 필요합니다."
  }
}
---

한 가상 서비스에서 실제로 지키는 규칙이 다음과 같다고 합시다. ‘요청 번호와 평가가 모두 같을 때만 기존 결과를 돌려준다.’ 이 문서를 인용한 답변에는 ‘평가가 달라도 번호만 같으면 기존 결과를 돌려주며 번호는 24시간 유효하다’고 적혀 있습니다.

앞부분은 평가가 달라도 된다고 합니다. 실제 규칙은 두 조건을 모두 요구하므로 앞부분은 틀렸습니다. 정확한 문서 제목을 붙여도 잘못된 주장이 맞게 되지는 않습니다.

뒷부분의 ‘24시간’도 살펴봅시다. 문서에는 유효 기간이 없습니다. 이 정보만으로는 실제 기간이 24시간인지 다른 값인지 모릅니다. 문서에 근거가 부족한 주장과 실제 규칙에 어긋난 주장을 구별해야 합니다.

언어 모델은 앞말에 이어질 표현의 확률을 계산합니다. 다른 안내문에서 자주 보이는 숫자가 자연스럽게 이어지더라도 이 서비스의 실제 설정까지 확인한 셈은 아닙니다. 유효 기간을 따로 확인할 수 없다면 그 부분은 알 수 없다고 밝히는 편이 정확합니다.
