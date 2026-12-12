---
{
  "id": "py-module",
  "name": "파이썬 모듈",
  "aliases": [
    "Python module",
    "import 문"
  ],
  "tags": [
    "Python",
    "코드 재사용"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬 모듈은 정의와 실행문을 한데 두고 고유한 이름 공간을 통해 접근하는 코드 단위입니다.",
  "summary": "가져오는 방식에 따라 호출할 때 파일에서 유래한 이름을 앞에 붙일지 결정됩니다.",
  "relations": [
    {
      "id": "function-parameters-return",
      "type": "prerequisite"
    },
    {
      "id": "local-variable-scope",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Modules",
      "url": "https://docs.python.org/3/tutorial/modules.html",
      "checked": "2026-12-12",
      "scope": "모듈의 이름 공간과 import로 불러오는 이름의 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "import math as m을 실행했다면 원주율을 어떻게 참조할까요?",
    "answer": "현재 이름 공간에는 m이 연결되므로 m.pi로 읽습니다."
  }
}
---

배송비를 계산하는 fee 함수를 parcel.py에 두고 같은 폴더의 주문 프로그램에서 import parcel을 실행합니다. 배송비는 parcel.fee(3)처럼 모듈을 통해 구합니다. 이때 주문 프로그램에서 따로 만든 fee라는 변수와 모듈의 함수는 구별됩니다.

반면 from parcel import fee라고 쓰면 현재 이름 공간에 fee를 직접 연결합니다. 이후 다른 모듈에서도 같은 이름을 이런 식으로 가져오면 나중에 가져온 쪽으로 연결이 바뀝니다.

모듈을 처음 불러올 때는 최상위 실행문도 실행됩니다. 같은 인터프리터에서 같은 이름을 통상적인 방식으로 다시 가져오면 이미 불러온 모듈을 재사용하므로 초기화 코드가 매번 실행될 것으로 기대하면 안 됩니다.
