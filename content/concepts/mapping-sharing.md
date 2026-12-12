---
{
  "id": "mapping-sharing",
  "name": "파일 매핑의 공유와 전용 방식",
  "aliases": [
    "MAP_SHARED",
    "MAP_PRIVATE"
  ],
  "tags": [
    "전용 매핑",
    "공유 매핑"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "공유 매핑과 전용 매핑은 매핑한 메모리에 쓴 변경을 같은 파일의 다른 매핑과 원본에 반영하는 방식이 다릅니다.",
  "summary": "같은 파일을 읽어도 수정 결과를 함께 쓸지 각자 따로 보관할지에 따라 매핑을 선택합니다. 이 선택만으로 여러 작업의 수정 순서까지 정해지지는 않습니다.",
  "relations": [
    {
      "id": "file-memory-mapping",
      "type": "prerequisite"
    },
    {
      "id": "fork-copy-on-write",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · mmap(2)",
      "url": "https://man7.org/linux/man-pages/man2/mmap.2.html",
      "scope": "MAP_SHARED 변경의 전파와 MAP_PRIVATE의 쓰기 시 복사",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "필터를 미리 적용해 사진을 비교하되 이번 수정이 원본에 기록되지 않게 하려 합니다. 어느 매핑을 선택할까요? 다른 작업까지 같은 변경을 바로 볼 수 있나요?",
    "answer": "전용 매핑을 선택합니다. 그 매핑에서 바꾼 결과가 원본이나 다른 작업의 매핑으로 전달되지는 않습니다."
  },
  "comparisonTable": {
    "caption": "쓰기 가능한 매핑의 변경",
    "columns": [
      "방식",
      "자신의 수정",
      "다른 작업과 원본에 전파"
    ],
    "rows": [
      [
        "MAP_PRIVATE",
        "자신에게 보임",
        "전파되지 않음"
      ],
      [
        "MAP_SHARED",
        "자신에게 보임",
        "같은 공유 구간과 파일에 반영 가능"
      ]
    ]
  }
}
---

작업자 두 명이 원본 지도에서 도로 색상을 바꿔 봅니다. 각자의 실험 결과만 보고 싶다면 쓰기가 가능한 전용 매핑을 사용할 수 있습니다. 한 사람이 고친 색은 그 변경으로 원본 파일이나 상대에게 전파되지 않습니다.

이번에는 두 프로세스가 같은 파일 영역을 공유 매핑해 공동 현황판을 만듭니다. 한쪽이 기록한 변경은 같은 구간을 공유한 다른 쪽에서도 볼 수 있고 원본 파일에 반영될 수 있습니다.

한 칸의 수를 읽어 1을 더한 뒤 다시 쓰는 작업을 둘이 동시에 하면 같은 옛값에서 출발해 갱신 하나가 사라질 수 있습니다. 자료를 공유할지와 읽기·수정 순서를 어떻게 맞출지 각각 설계합니다.
