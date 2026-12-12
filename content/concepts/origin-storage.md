---
{
  "id": "origin-storage",
  "name": "출처별 로컬 저장소",
  "aliases": [
    "localStorage"
  ],
  "tags": [
    "브라우저 저장소"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "localStorage는 같은 출처의 문서가 공유하며 일반적으로 브라우저를 다시 열어도 남는 문자열 저장소입니다.",
  "summary": "화면 설정처럼 다시 만들 수 있는 작은 값을 보관합니다. 출처가 바뀌거나 사용자가 저장소를 지워도 정상적으로 시작할 수 있어야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "web-url"
    },
    {
      "type": "compare",
      "id": "tab-storage"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Window: localStorage property - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
      "checked": "2026-12-12",
      "scope": "문자열 값과 출처, 지속 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "노트북에서 저장한 테마가 휴대전화에 나타나지 않습니다. 같은 주소로 접속했으니 오류일까요?",
    "answer": "이 저장소는 해당 브라우저 환경에 속합니다. 기기 사이 공유가 필요하면 계정 설정을 동기화하는 별도 경로가 필요합니다."
  },
  "comparisonTable": {
    "caption": "기본 동작 비교",
    "columns": [
      "기준",
      "sessionStorage",
      "localStorage"
    ],
    "rows": [
      [
        "독립 탭 간 변경 공유",
        "분리",
        "같은 출처에서 공유"
      ],
      [
        "일반적인 탭 종료",
        "세션 종료",
        "값 유지"
      ]
    ]
  }
}
---

읽기 화면에서 글자 크기를 18로 맞췄습니다. localStorage.setItem('fontSize', '18')로 기록하면 같은 출처의 다른 글에서도 이 값을 읽을 수 있습니다.

다음 날 getItem으로 꺼낸 결과는 문자열입니다. 한 단계 크게 하려고 바로 1을 더하면 '181'이 됩니다. 값이 존재하는지 확인하고 숫자로 바꾼 다음 허용 범위에 들어오는지 검사합니다.

같은 호스트라도 HTTP에서 HTTPS로 옮기면 저장 영역이 달라집니다. 브라우저 정책에 따라 접근이 차단되기도 합니다. 이런 경우 기본 크기로 글을 보여 주면 설정 하나 때문에 학습이 막히지 않습니다.
