---
{
  "id": "hard-link",
  "name": "하드 링크",
  "aliases": [
    "Hard Link",
    "경성 링크"
  ],
  "tags": [
    "링크 수",
    "디렉터리 엔트리"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "하드 링크는 하나의 파일을 직접 가리키는 디렉터리 항목으로, 같은 파일에 여러 이름을 줄 수 있습니다.",
  "summary": "기존 이름과 새 이름은 같은 파일의 동등한 입구입니다. 한 이름으로 내용을 바꾸면 다른 이름으로 읽어도 변경이 보입니다.",
  "relations": [
    {
      "id": "inode-number",
      "type": "prerequisite"
    },
    {
      "id": "secondary-storage",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · link(2)",
      "url": "https://man7.org/linux/man-pages/man2/link.2.html",
      "scope": "기존 파일에 새 이름을 붙이는 동작과 파일 시스템 경계",
      "checked": "2026-12-12"
    },
    {
      "title": "Linux man-pages · unlink(2)",
      "url": "https://man7.org/linux/man-pages/man2/unlink.2.html",
      "scope": "이름 제거와 남은 연결",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 파일에 a와 b 두 이름이 있습니다. a를 제거한 뒤 b로 읽을 수 있나요? b를 별도 디스크의 독립적인 백업으로 봐도 될까요?",
    "answer": "b가 남았으므로 읽을 수 있습니다. 두 이름은 같은 파일 시스템의 한 파일을 가리키므로 그 파일의 손상에 대비한 독립 사본은 아닙니다."
  }
}
---

원본 사진의 이름이 may.jpg입니다. 같은 파일 시스템의 전시 폴더에도 하드 링크를 만들어 cover.jpg라는 이름을 붙였습니다. 두 이름의 아이노드 번호는 같고 이 사진에 붙은 이름은 두 개입니다.

편집기가 cover.jpg를 열어 그 파일 자체의 앞부분을 수정하면 may.jpg로 읽을 때도 바뀐 내용이 나옵니다. 반면 전시 폴더에서 cover.jpg라는 이름만 지우면 may.jpg는 남습니다.

편집기가 임시 파일에 새 내용을 쓰고 이름을 교체하는 방식이라면 교체된 이름은 다른 파일을 가리킬 수 있습니다. 하드 링크를 만든 두 이름이 언제까지 같은 대상을 가리킬지는 저장 방식에도 달려 있습니다.
