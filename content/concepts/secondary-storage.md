---
{
  "id": "secondary-storage",
  "name": "보조기억장치와 파일 저장",
  "aliases": [
    "보조기억장치",
    "보조 기억 장치",
    "Secondary Storage",
    "스토리지"
  ],
  "tags": [
    "SSD",
    "HDD",
    "비휘발성",
    "파일 저장"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "보조기억장치는 전원을 꺼도 데이터가 남도록 프로그램과 파일을 보관하는 장치입니다.",
  "summary": "책 표지 사진을 보관할 공간이 부족한 문제와 많은 사진을 동시에 편집할 때 작업 공간이 부족한 문제는 다릅니다. 먼저 어느 시점에 어떤 데이터가 필요한지 구분해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "main-memory"
    },
    {
      "type": "compare",
      "id": "main-memory"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kingston · 메모리와 저장장치의 차이",
      "url": "https://www.kingston.com/en/blog/pc-performance/difference-between-memory-storage",
      "checked": "2026-12-12",
      "scope": "실행 중인 작업과 장기 보관 자료 구분"
    },
    {
      "title": "IBM · 데이터 저장",
      "url": "https://www.ibm.com/think/topics/data-storage",
      "checked": "2026-12-12",
      "scope": "SSD와 하드 디스크의 저장 방식"
    },
    {
      "title": "OSTEP 39장 · 파일과 디렉터리",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf",
      "checked": "2026-12-12",
      "scope": "지속 저장, 파일 읽기와 쓰기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "한 장에 2MB인 표지 파일 500장 중 열 장씩 편집합니다. 파일 500장의 크기를 합치면 얼마인가요? 이 크기만으로 열 장을 편집하는 데 필요한 RAM이 정확히 20MB라고 할 수 없는 이유는 무엇인가요?",
    "answer": "파일 내용은 500 × 2MB로 1,000MB입니다. 작업 중에는 화면용 데이터와 수정 내역 등도 필요하므로 파일 열 장의 크기만으로 RAM 사용량을 정할 수 없습니다."
  },
  "comparisonTable": {
    "caption": "사진 한 장을 편집할 때",
    "columns": [
      "구분",
      "RAM",
      "SSD·HDD"
    ],
    "rows": [
      [
        "역할",
        "편집 중인 데이터",
        "저장한 파일"
      ],
      [
        "전원이 끊기면",
        "내용 소실",
        "저장한 내용 유지"
      ]
    ]
  }
}
---

도서관이 표지 사진 500장을 보관하고 한 번에 10장씩 열어 편집합니다. 사진 파일이 각각 2MB라면 파일 내용만 합쳐 1,000MB를 보관할 공간이 필요합니다. MB는 데이터의 크기를 나타내는 메가바이트입니다.

SSD나 하드 디스크(HDD)는 보관할 파일을 두는 장치입니다. 전원을 껐다 켜도 저장을 마친 파일은 다시 읽을 수 있습니다. 이렇게 전원 없이도 내용을 유지하는 성질을 비휘발성이라고 합니다.

이 편집기는 열어 놓은 사진과 수정 내역을 RAM에 둔다고 가정합니다. 사진 파일의 크기만 알고서는 편집기가 화면에 그리기 위해 준비한 데이터와 수정 이력의 크기까지 알 수 없습니다. 사진 열 장을 편집할 때 필요한 메모리가 정확히 20MB라고 단정할 수 없는 이유입니다.

사진을 덮어쓰고 저장을 마치면 다음에 파일을 열 때 수정한 사진을 보게 됩니다. 비휘발성은 잘못 덮어쓴 파일의 이전 버전까지 남긴다는 뜻은 아닙니다. 이전 버전이 필요하다면 따로 보관해야 합니다.
