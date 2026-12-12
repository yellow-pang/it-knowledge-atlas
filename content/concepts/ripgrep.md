---
{
  "id": "ripgrep",
  "name": "ripgrep 문자열 검색",
  "aliases": [
    "rg",
    "ripgrep",
    "립그렙"
  ],
  "tags": [
    "고정 문자열",
    "정규 표현식",
    "소스 검색",
    "gitignore"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "ripgrep은 디렉터리 안의 파일을 따라가며 지정한 패턴과 일치하는 줄을 찾는 명령줄 도구입니다.",
  "summary": "예약 화면에서 쓰는 키인 room.id를 찾을 때 roomXid까지 보일 수 있습니다. 기본 검색에서는 마침표를 정규 표현식의 일부로 해석합니다. 마침표 자체가 필요하면 고정 문자열 검색을 선택합니다.",
  "relations": [
    {
      "type": "related",
      "id": "git-commit"
    },
    {
      "type": "related",
      "id": "jq-json-filter"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "BurntSushi/ripgrep · README",
      "url": "https://github.com/BurntSushi/ripgrep",
      "checked": "2026-12-12",
      "scope": "줄 단위 재귀 검색과 무시 목록, 숨김 파일, 바이너리의 기본 처리"
    },
    {
      "title": "BurntSushi/ripgrep · User guide",
      "url": "https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md",
      "checked": "2026-12-12",
      "scope": "-F 또는 --fixed-strings 옵션으로 검색어 자체를 찾는 방법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "기본 검색에 포함되는 src/example.txt에 app.id, appXid, app.identifier가 각각 한 줄씩 있습니다. rg -F 'app.id' src로 src 아래 이 파일을 찾으면 어느 줄이 나오고, 왜 정확한 변수 사용 횟수와 다를까요?",
    "answer": "app.id와 app.identifier가 나옵니다. -F는 마침표를 그대로 찾지만 식별자의 끝을 검사하지 않습니다. appXid에는 마침표가 없어 제외됩니다."
  }
}
---

예약 번호를 화면에 표시하는 코드를 찾으려고 터미널에서 rg 'room.id' src를 실행합니다. rg는 ripgrep의 실행 명령이고 src는 검색할 폴더입니다. 작은따옴표는 셸에서 검색어를 하나의 인수로 전달하는 데 씁니다.

기본 검색에서 마침표는 줄바꿈을 제외한 임의의 한 문자와 맞을 수 있습니다. 그래서 room.id와 roomXid가 모두 나타납니다. 셸에서 따옴표로 감쌌어도 검색 도구는 전달받은 패턴을 정규 표현식으로 읽습니다.

rg -F 'room.id' src를 실행하면 마침표를 포함한 문자들이 그대로 이어진 곳만 찾습니다. 다만 room.identifier에도 앞부분에 같은 문자열이 있으므로 결과가 모두 같은 변수라고 단정할 수는 없습니다.

기본 재귀 검색에서는 숨김 파일과 무시 규칙에 해당하는 파일, 바이너리 파일이 빠질 수 있습니다. 결과가 없다고 키가 사라졌다고 결론 내리기 전에 검색한 경로와 프로젝트의 무시 규칙을 살핍니다.
