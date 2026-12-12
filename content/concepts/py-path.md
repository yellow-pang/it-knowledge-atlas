---
{
  "id": "py-path",
  "name": "경로 조합과 파일명 분해",
  "aliases": [
    "pathlib.Path",
    "경로 객체"
  ],
  "tags": [
    "Python",
    "파일 경로"
  ],
  "domains": [
    "programming"
  ],
  "definition": "경로 객체는 파일이나 디렉터리의 위치를 이루는 부분을 조합하고 마지막 이름 등을 구분해 읽을 수 있도록 만든 값입니다.",
  "summary": "파이썬의 pathlib에서 경로를 만드는 일과 실제 저장 장치에 파일을 만드는 일은 별개의 작업입니다. 경로 이름만으로 할 수 있는 계산부터 확인합니다.",
  "relations": [
    {
      "id": "py-slice",
      "type": "prerequisite"
    },
    {
      "id": "file-descriptor",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · pathlib",
      "url": "https://docs.python.org/3/library/pathlib.html",
      "checked": "2026-12-12",
      "scope": "경로 조합 연산자, name·stem·suffix 속성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "Path(\"자료\") / \"실습.v2.txt\"에서 파일 이름과 stem을 각각 구하세요. 이 식을 실행한 뒤 바로 파일 내용을 읽을 수 있다고 확신할 수 있나요?",
    "answer": "이름은 \"실습.v2.txt\", stem은 \"실습.v2\"입니다. 위치를 나타내는 값만 만들었으므로 실제 파일 존재나 읽기 권한은 확인되지 않았습니다."
  }
}
---

보고서가 연도별 폴더 안에 있습니다. 폴더명 "reports", 연도 "2026", 파일명 "spring.final.csv"를 받아 현재 환경에서 쓸 경로를 만들려고 합니다.

Path("reports") / "2026" / "spring.final.csv"처럼 경로 객체에 각 부분을 이어 붙입니다. 여기서 /는 경로의 구성 요소를 결합하는 연산자입니다. 결합한 값을 p라고 합시다.

p.name은 "spring.final.csv"이고 p.suffix는 마지막 확장자인 ".csv"입니다. p.stem은 그 부분만 뺀 "spring.final"입니다. 이름 가운데 마침표가 있다고 첫 마침표에서 자르면 일부를 잃습니다. 이 속성들을 읽을 때 해당 파일이 실제로 있을 필요는 없습니다.
