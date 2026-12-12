---
{
  "id": "symbolic-link",
  "name": "심볼릭 링크",
  "aliases": [
    "Symbolic Link",
    "심볼 링크",
    "소프트 링크"
  ],
  "tags": [
    "경로 참조",
    "끊어진 링크"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "심볼릭 링크는 다른 파일이나 디렉터리를 찾을 경로를 내용으로 가진 별도 파일입니다.",
  "summary": "하드 링크와 달리 이름을 따라가는 과정이 한 번 더 있습니다. 대상 경로가 사라지면 링크 자체는 남아도 그 경로로 내용을 읽을 수 없습니다.",
  "relations": [
    {
      "id": "path-resolution",
      "type": "prerequisite"
    },
    {
      "id": "hard-link",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · symlink(7)",
      "url": "https://man7.org/linux/man-pages/man7/symlink.7.html",
      "scope": "대상 경로를 담는 링크와 상대 경로 및 끊어진 링크의 해석",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "/docs/latest가 같은 폴더의 guide.txt를 상대 경로로 가리킵니다. guide.txt를 다른 곳으로 옮긴 뒤 기존 자리에 새 파일을 만들면 latest는 어느 쪽을 가리킬까요?",
    "answer": "링크는 /docs/guide.txt라는 경로를 다시 찾으므로 그 자리에 생긴 새 파일을 가리킵니다. 옮겨진 원본을 기억해서 따라가지는 않습니다."
  },
  "comparisonTable": {
    "caption": "파일 이름이 사라진 뒤",
    "columns": [
      "연결 방식",
      "기억하는 대상",
      "기존 이름 제거 시"
    ],
    "rows": [
      [
        "하드 링크",
        "파일 자체",
        "남은 이름으로 접근"
      ],
      [
        "심볼릭 링크",
        "대상 경로",
        "그 경로가 비면 연결이 끊김"
      ]
    ]
  }
}
---

발표 자료 폴더 /show 안의 current가 상대 경로 v2를 담은 심볼릭 링크라고 합시다. /show/current/intro.png를 열면 /show/v2/intro.png를 따라갑니다.

상대 경로인 v2의 기준은 링크가 놓인 /show입니다. 프로그램이 /home에서 출발해 같은 절대 경로를 열어도 그 기준은 바뀌지 않습니다. 링크만 별도 폴더로 옮기면 기준이 달라질 수 있습니다.

이제 v2 폴더 이름을 v3로 바꾸고 링크는 그대로 뒀습니다. current는 여전히 v2를 찾으므로 대상이 없는 링크가 됩니다. 새 이름을 따라가게 하려면 링크가 가리키는 경로도 맞춰야 합니다.
