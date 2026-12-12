---
{
  "id": "page-residency",
  "name": "페이지의 메모리 상주 여부",
  "aliases": [
    "mincore",
    "Resident Page"
  ],
  "tags": [
    "페이지 캐시",
    "메모리 측정"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "페이지의 상주 여부는 특정 시점에 그 페이지가 실제 메모리에 올라와 있는지를 나타냅니다.",
  "summary": "리눅스의 mincore로 매핑한 구간을 페이지별로 조사할 수 있습니다. 관측 결과가 앞으로도 계속 유지된다는 보장은 없습니다.",
  "relations": [
    {
      "id": "file-memory-mapping",
      "type": "prerequisite"
    },
    {
      "id": "page-fault",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · mincore(2)",
      "url": "https://man7.org/linux/man-pages/man2/mincore.2.html",
      "scope": "페이지 단위 상주 비트와 조사 직후 상태가 바뀔 수 있는 이유",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "이미지 뷰어가 매핑한 파일의 모든 페이지가 상주한다고 나왔습니다. 창을 다시 열 때도 디스크 읽기가 없을까요?",
    "answer": "그동안 운영체제가 페이지를 회수할 수 있으므로 단정할 수 없습니다. 상주 상태를 조사하는 호출은 페이지를 메모리에 고정하지 않습니다."
  }
}
---

사전 앱이 수백 메가바이트짜리 색인 파일을 매핑했습니다. 가상 주소의 범위는 넓지만 사용자가 오늘 검색한 단어가 일부라면 실제 메모리에 올라온 페이지는 그보다 훨씬 적을 수 있습니다.

리눅스에서 권한이 있는 자기 파일의 매핑을 mincore로 조사하면 페이지마다 결과 바이트를 하나씩 받습니다. 각 바이트의 가장 낮은 비트가 1이면 조사 시점에 해당 페이지가 메모리에 있었다는 뜻입니다.

결과를 받아 처리하는 동안 다른 작업이 메모리를 요구해 일부 페이지가 밀려날 수 있습니다. 반대로 다른 프로세스가 같은 파일을 읽어 새로 올라오는 페이지도 있습니다. 관측값으로 다음 검색 시간을 확정하기 어려운 이유입니다.
