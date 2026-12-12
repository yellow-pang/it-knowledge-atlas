---
{
  "id": "structured-output",
  "name": "구조화 출력",
  "aliases": [
    "Structured Outputs",
    "구조화된 출력",
    "JSON Schema"
  ],
  "tags": [
    "Ollama",
    "응답 검증",
    "필수 필드"
  ],
  "domains": [
    "ai"
  ],
  "definition": "구조화 출력은 모델의 응답을 프로그램이 바로 읽을 수 있도록 항목 이름과 자료형 등을 미리 정한 형식에 맞춰 생성하는 방식입니다.",
  "summary": "대출 기한을 날짜와 일수로 나눠 받으면 앱이 긴 답변에서 숫자를 찾아낼 필요가 줄어듭니다. 일수가 정수인지 확인하는 일과 실제 규정에 맞는 숫자인지 확인하는 일은 구별해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "language-model"
    },
    {
      "type": "related",
      "id": "prompt-engineering"
    },
    {
      "type": "related",
      "id": "tool-calling"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Ollama · Structured Outputs",
      "url": "https://docs.ollama.com/capabilities/structured-outputs",
      "checked": "2026-12-12",
      "scope": "Generating structured JSON with a schema의 format 입력과 응답 검증 예시"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "응답 규칙은 제목이 문자열이고 대출일수가 정수인 두 항목을 필수로 요구합니다. 모델은 제목에 ‘일반 도서’, 대출일수에 정수 21을 채웠습니다. 규정의 일반 도서 대출 기간은 14일입니다. 어떤 검사를 통과하며 어떤 검사에서 수정해야 할까요?",
    "answer": "필수 항목과 자료형 검사는 통과합니다. 실제 규정과 대조하면 21일이 틀렸으므로 14일로 고쳐야 합니다. 규칙에 자료형만 지정하면 올바른 기간까지 판정할 수 없습니다."
  }
}
---

독서 앱이 모델의 답에서 책 제목과 대출 기간을 추출해 표에 넣습니다. ‘이 책은 두 주 동안 빌릴 수 있어요’처럼 매번 다른 문장으로 답을 받으면 기간을 같은 단위의 숫자로 바꾸는 일이 생깁니다.

데이터의 모양을 기술하는 규칙을 스키마라고 합니다. 예를 들어 JSON 스키마로 제목은 글자들의 나열인 문자열, 대출일수는 정수라고 지정하고 두 항목 모두 빠지지 않도록 정합니다.

Ollama의 구조화 출력 예제는 요청의 format에 이 규칙을 담습니다. 앱은 받은 응답이 규칙에 맞는지 다시 검사한 뒤 필요한 항목을 읽습니다. 대출일수로 ‘두 주’라는 문자열이 왔다면 정수 조건에서 걸러집니다.

그런데 10과 14는 둘 다 정수입니다. 어느 값이 맞는지는 해당 도서 종류의 대출 규정과 비교해야 합니다. 자료가 부족할 때는 ‘확인 불가’ 상태를 표현할 수 있도록 별도 항목이나 빈 값을 허용하는 규칙도 고려합니다.
