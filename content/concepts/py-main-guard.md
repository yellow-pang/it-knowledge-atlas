---
{
  "id": "py-main-guard",
  "name": "파이썬 직접 실행 조건",
  "aliases": [
    "Python main guard",
    "__main__"
  ],
  "tags": [
    "Python",
    "실행 진입점"
  ],
  "domains": [
    "programming"
  ],
  "definition": "직접 실행 조건은 현재 모듈의 __name__ 값이 \"__main__\"일 때만 특정 코드를 실행하는 분기입니다.",
  "summary": "함수를 불러와 시험하는 동안 사용자 입력을 기다리게 되는 문제를 피할 수 있습니다.",
  "relations": [
    {
      "id": "py-module",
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
      "title": "Python 3 · Modules",
      "url": "https://docs.python.org/3/tutorial/modules.html",
      "checked": "2026-12-12",
      "scope": "스크립트로 실행한 모듈에서 __name__에 지정되는 값"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "도구 파일에서 조건문 앞에 버전을 출력하고 조건 안에서 메뉴를 띄웁니다. 처음 가져오면 무엇이 보일까요?",
    "answer": "버전은 출력됩니다. 메뉴를 띄우는 문장은 직접 실행 조건을 통과하지 못합니다."
  }
}
---

점수를 등급으로 바꾸는 파이썬 파일을 혼자 실행하면 점수를 물어보고 결과를 출력하게 만들었습니다. 다른 파일에서 등급 함수만 가져오고 싶은데 맨 아래에 입력문이 그대로 있으면 가져오는 순간 프로그램이 답을 기다립니다.

등급 함수는 최상위에 정의하고 입력과 출력은 if __name__ == "__main__": 아래에 들여씁니다. 이 파일을 스크립트로 실행하면 조건이 참이고, 모듈 이름으로 불러오면 __name__에 그 이름이 붙어 조건이 거짓입니다.

분기에 넣은 부분만 건너뜁니다. 함수 정의까지 조건 안으로 옮기면 다른 파일이 정상적으로 불러오더라도 필요한 함수를 찾지 못합니다.
