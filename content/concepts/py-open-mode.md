---
{
  "id": "py-open-mode",
  "name": "파일 모드와 문자 인코딩",
  "aliases": [
    "Python open",
    "텍스트 모드",
    "바이너리 모드"
  ],
  "tags": [
    "Python",
    "파일 읽기"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파일 모드는 파일을 읽거나 쓰는 방법과 데이터를 문자 또는 바이트 중 어떤 형태로 주고받을지를 지정하는 설정입니다.",
  "summary": "파이썬에서 UTF-8 문서를 읽는다면 인코딩을 명시할 수 있습니다. 이미지처럼 바이트를 그대로 처리해야 하는 파일은 이진 모드를 사용합니다.",
  "relations": [
    {
      "id": "py-path",
      "type": "prerequisite"
    },
    {
      "id": "utf-8",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Input and Output",
      "url": "https://docs.python.org/3/tutorial/inputoutput.html",
      "checked": "2026-12-12",
      "scope": "open의 읽기·쓰기·추가 모드와 텍스트 및 이진 입출력"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "UTF-8로 \"AB가\"만 저장한 파일을 텍스트로 읽고 이진으로 읽으면 길이가 어떻게 다른가요? 기존 문장 뒤에 글을 덧붙일 때는 어떤 모드를 쓸까요?",
    "answer": "세 문자와 다섯 바이트입니다. A와 B가 각각 한 바이트, 가가 세 바이트입니다. 텍스트를 끝에 추가하려면 \"a\"를 사용합니다."
  }
}
---

파일에 줄바꿈 없이 "한A"가 UTF-8로 저장돼 있습니다. open에서 모드 "r"과 encoding="utf-8"을 지정한 뒤 파일 전체를 읽으면 문자열이 나옵니다. len으로 센 길이는 2입니다.

같은 파일을 모드 "rb"로 읽으면 디코딩하지 않은 바이트가 나옵니다. 한글 한 글자에 세 바이트, A에 한 바이트가 필요하므로 길이는 4입니다. 이진 모드에는 문자 인코딩 인수를 주지 않습니다.

처리한 기록을 기존 일지 끝에 더하려면 모드 "a"를 씁니다. "w"는 기존 파일을 정상적으로 여는 순간 내용을 비우므로 새 기록을 쓰는 코드가 실행되기 전에도 이전 내용이 사라질 수 있습니다.
