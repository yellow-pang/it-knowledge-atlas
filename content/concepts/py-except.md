---
{
  "id": "py-except",
  "name": "예외 포착과 실행 범위",
  "aliases": [
    "try except",
    "파이썬 예외 처리"
  ],
  "tags": [
    "Python",
    "ValueError"
  ],
  "domains": [
    "programming"
  ],
  "definition": "예외 포착은 실행 중 발생한 예외가 지정한 종류에 해당하면 준비한 처리 코드로 제어를 넘기는 방법입니다.",
  "summary": "파이썬은 try 안에서 예외가 발생하면 남은 문장을 건너뛰고 일치하는 except를 찾습니다. 같은 종류의 오류가 다른 작업에서도 발생할 수 있어 어디까지 묶는지가 중요합니다.",
  "relations": [
    {
      "id": "data-type-conversion",
      "type": "prerequisite"
    },
    {
      "id": "conditional-branch",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Errors and Exceptions",
      "url": "https://docs.python.org/3/tutorial/errors.html",
      "checked": "2026-12-12",
      "scope": "try 블록의 중단, 예외 유형에 따른 처리와 else 실행"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "try에서 int(\"3.5\")를 실행한 뒤 출력하고 except ValueError와 else에 각각 안내 문장이 있습니다. 어느 부분이 실행될까요?",
    "answer": "정수 변환이 실패해 try 안의 뒤쪽 출력은 건너뜁니다. ValueError 처리 문장이 실행되고 예외 없이 끝났을 때만 들어가는 else는 건너뜁니다."
  }
}
---

신청 화면에서 입력한 수량을 int(text)로 바꿔 재고를 계산합니다. 입력이 "셋"이면 변환할 수 없다는 ValueError가 나므로 정수를 다시 입력하라고 안내하고 싶습니다.

변환문만 try 안에 넣고 except ValueError에서 안내합니다. 변환에 성공한 경우에만 수행할 재고 계산은 else 쪽으로 옮길 수 있습니다. 이렇게 하면 실패했을 때 값이 없는 수량으로 계산하지 않습니다.

재고 계산까지 같은 try 안에 두면 그 안에서 다른 이유로 ValueError가 나더라도 입력 오류라고 안내하게 됩니다. 사용자가 고칠 수 있는 입력 문제와 프로그램 안의 계산 문제를 구별해야 합니다.
