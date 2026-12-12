---
{
  "id": "py-with",
  "name": "with 문과 파일 수명",
  "aliases": [
    "Python with",
    "Context manager",
    "문맥 관리자"
  ],
  "tags": [
    "Python",
    "파일 닫기"
  ],
  "domains": [
    "programming"
  ],
  "definition": "with 문은 정해진 블록에 들어가고 나올 때 처리할 일을 문맥 관리자에게 맡기는 구문입니다.",
  "summary": "파일 객체를 문맥 관리자로 쓰면 본문이 정상으로 끝나든 예외가 나든 블록에서 나갈 때 파일을 닫습니다. 닫은 뒤에도 쓸 자료는 블록 안에서 꺼내 둡니다.",
  "relations": [
    {
      "id": "py-open-mode",
      "type": "prerequisite"
    },
    {
      "id": "py-finally",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Input and Output",
      "url": "https://docs.python.org/3/tutorial/inputoutput.html",
      "checked": "2026-12-12",
      "scope": "with로 연 파일이 블록을 벗어날 때 닫히는 동작"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "with 블록 안에서 파일 두 줄을 리스트로 읽어 두고 블록을 나왔습니다. 이미 읽은 리스트를 순회하는 일과 같은 파일 객체에서 세 번째 줄을 읽는 일 중 무엇이 가능할까요?",
    "answer": "리스트는 메모리에 남아 있어 순회할 수 있습니다. 파일은 닫혔으므로 같은 객체에서 더 읽을 수 없습니다. 세 번째 줄도 필요하다면 블록 안에서 읽어 둡니다."
  }
}
---

성적 파일 첫 줄에는 과목 이름이 있고 뒤에는 점수가 있습니다. 제목만 읽어서 보여 주는 기능에서 파일을 계속 열어 둘 이유는 없습니다.

with open(path, encoding="utf-8") as f로 시작하는 블록 안에서 title = f.readline()을 실행합니다. 블록을 벗어나면 열린 파일은 닫히지만 title이라는 문자열은 남아 화면에 표시할 수 있습니다.

반대로 블록 안에서 f만 받아 놓고 밖에서 f.readline()을 실행하면 닫힌 파일을 읽으려 해 ValueError가 납니다. 본문에서 점수 변환 중 예외가 났다면 파일은 닫혀도 변환 실패까지 해결되지는 않으므로 필요하면 별도 처리합니다.
