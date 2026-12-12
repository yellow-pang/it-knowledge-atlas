---
{
  "id": "py-kwargs",
  "name": "가변 키워드 인수 모으기",
  "aliases": [
    "Python **kwargs",
    "가변 키워드 인자"
  ],
  "tags": [
    "Python",
    "인자 전달"
  ],
  "domains": [
    "programming"
  ],
  "definition": "가변 키워드 인수는 함수 정의의 다른 매개변수와 연결되지 않은 이름 있는 인수를 한 사전으로 받는 방식입니다.",
  "summary": "파이썬에서 **를 붙인 매개변수에 입력 이름이 키로 모입니다. 호출 쪽에서는 **를 써서 사전에 들어 있는 이름과 값을 각각 전달할 수 있습니다.",
  "relations": [
    {
      "id": "py-keyword-argument",
      "type": "prerequisite"
    },
    {
      "id": "dictionary",
      "type": "prerequisite"
    },
    {
      "id": "py-args",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · More Control Flow Tools",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "checked": "2026-12-12",
      "scope": "이름이 남는 인수의 사전 수집과 매핑을 이용한 호출"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "def tag(name, **attrs)로 정의한 함수를 tag(name=\"책\", color=\"파랑\")으로 부릅니다. attrs는 무엇이며 tag(\"책\")으로 부르면 어떻게 되나요?",
    "answer": "첫 호출은 {\"color\": \"파랑\"}입니다. name은 선언된 매개변수가 받습니다. 두 번째 호출에는 남는 키워드 인수가 없어 빈 사전을 받습니다."
  }
}
---

보고서의 제목은 반드시 받고 글꼴과 언어는 선택하도록 report(title, **options)를 정의했습니다. report("월간", font=14, lang="ko")를 호출합니다.

title은 "월간"이고 options는 {"font": 14, "lang": "ko"}입니다. 이미 title이 받은 값은 options에 들어가지 않습니다. extra라는 사전에 두 옵션을 담아 report("월간", **extra)로 보내도 같은 결과를 얻습니다.

font를 fnot로 잘못 써도 이 함수는 fnot라는 키를 받을 수 있습니다. 호출에 성공했는데 글꼴이 적용되지 않는다면 옵션 이름을 허용 목록과 비교합니다. 사용할 이름이 몇 개뿐이라면 매개변수로 직접 선언하는 방법도 있습니다.
