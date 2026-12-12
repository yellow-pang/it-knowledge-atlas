---
{
  "id": "py-package",
  "name": "파이썬 패키지",
  "aliases": [
    "Python package",
    "일반 패키지"
  ],
  "tags": [
    "Python",
    "코드 구조"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬 패키지는 여러 모듈을 계층적인 이름 아래 묶는 모듈입니다.",
  "summary": "다른 폴더에 같은 이름의 모듈이 있어도 패키지 경로를 붙여 구별할 수 있습니다.",
  "relations": [
    {
      "id": "py-module",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Modules",
      "url": "https://docs.python.org/3/tutorial/modules.html",
      "checked": "2026-12-12",
      "scope": "하위 모듈의 점 표기와 일반 패키지의 초기화 파일"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "초기화 파일이 빈 music 패키지의 tune.py 안에 play 함수가 있습니다. 함수만 바로 가져오는 구문은 무엇일까요?",
    "answer": "from music.tune import play로 하위 모듈까지 지정해 함수를 가져옵니다."
  }
}
---

행사 관리 코드에서 사람 명단과 물품 명단을 각각 읽어 들입니다. 두 곳 모두 읽는 역할을 reader.py에 둔다면 people.reader와 stock.reader처럼 상위 패키지를 달리해 어떤 자료를 다루는지 드러낼 수 있습니다.

파이썬이 찾을 수 있는 위치에 people 폴더를 만들고 그 안에 __init__.py와 reader.py를 두면 일반 패키지를 구성할 수 있습니다. 초기화 파일은 비워 두어도 되며, import people.reader로 하위 모듈을 지정합니다.

import people만으로 모든 하위 모듈이 자동으로 로드된다고 가정하면 안 됩니다. 또 초기화 파일을 두지 않는 이름 공간 패키지도 있어 모든 패키지에 같은 파일 규칙을 적용할 수는 없습니다.
