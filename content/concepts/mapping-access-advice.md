---
{
  "id": "mapping-access-advice",
  "name": "매핑 영역의 접근 방식 힌트",
  "aliases": [
    "madvise",
    "MADV_RANDOM",
    "MADV_SEQUENTIAL"
  ],
  "tags": [
    "순차 접근",
    "임의 접근"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "메모리 매핑의 접근 방식 힌트는 프로그램이 특정 주소 구간을 어떤 순서로 사용할지 커널에 알리는 정보입니다.",
  "summary": "리눅스는 순차 접근 힌트를 받아 앞쪽 페이지를 미리 읽거나 지나간 페이지를 일찍 회수할 수 있습니다. 힌트에 맞지 않는 순서로도 읽을 수 있습니다.",
  "relations": [
    {
      "id": "file-memory-mapping",
      "type": "prerequisite"
    },
    {
      "id": "locality",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · madvise(2)",
      "url": "https://man7.org/linux/man-pages/man2/madvise.2.html",
      "scope": "MADV_RANDOM과 MADV_SEQUENTIAL의 예상 접근 순서 및 미리 읽기와 회수",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "영상의 임의 시점에서 한 프레임씩 꺼내는 편집기가 순차 힌트를 쓰면 왜 손해를 볼 수 있을까요?",
    "answer": "방문하지 않을 주변 페이지까지 미리 읽어 입출력과 메모리를 쓸 수 있습니다. 여러 시점으로 자주 이동한다면 임의 접근 힌트를 비교해 볼 만합니다."
  }
}
---

천문 사진을 분석하는 도구가 파일 앞부분의 색인에서 임의의 위치로 여러 번 이동하고, 본문에서는 화소를 처음부터 끝까지 읽습니다. 같은 파일에서도 두 구간의 접근 순서가 다릅니다.

리눅스의 madvise에는 매핑된 주소 구간을 지정합니다. 색인에 MADV_RANDOM을 주면 이웃 페이지를 미리 읽어도 쓸 일이 드물다고 알립니다. 본문에 MADV_SEQUENTIAL을 주면 앞으로 연속해서 읽을 가능성이 크다고 알립니다.

본문을 한 번 더 읽는다면 이미 지난 페이지를 빨리 회수하는 선택이 오히려 불리할 수 있습니다. 두 힌트는 접근 순서를 강제하지 않으므로 실제 사용 패턴을 대표하는 작업으로 적용 전후의 읽기 시간과 입출력을 비교합니다.
