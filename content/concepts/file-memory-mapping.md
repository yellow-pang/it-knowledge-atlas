---
{
  "id": "file-memory-mapping",
  "name": "파일의 메모리 매핑",
  "aliases": [
    "mmap",
    "Memory Mapped File"
  ],
  "tags": [
    "주소 공간",
    "페이지 단위 접근"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "파일의 메모리 매핑은 파일의 일부를 프로세스의 가상 주소 구간에 연결해 메모리를 읽듯 접근할 수 있게 하는 방식입니다.",
  "summary": "가상 주소 구간을 확보했다는 사실만으로 파일 전체를 주기억장치에 올렸다고 볼 수 없습니다. 실제 페이지 접근 시점에 자료가 필요해질 수 있습니다.",
  "relations": [
    {
      "id": "virtual-memory",
      "type": "prerequisite"
    },
    {
      "id": "file-descriptor",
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
      "title": "Linux man-pages · mmap(2)",
      "url": "https://man7.org/linux/man-pages/man2/mmap.2.html",
      "scope": "파일 오프셋과 가상 주소 구간의 연결, 매핑 후 디스크립터 수명",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파일 위치 4096부터 한 페이지를 매핑하고 시작 주소에 5를 더한 곳을 읽습니다. 어느 바이트에 해당하며 원래 번호를 닫으면 연결도 즉시 사라질까요?",
    "answer": "위치 4101에 해당합니다. 매핑이 성립한 뒤 원래 디스크립터를 닫아도 그 이유만으로 매핑이 풀리지는 않습니다."
  }
}
---

전자 사전 파일에서 빈번히 참조하는 부분을 매핑합니다. 이 시스템의 페이지 크기가 4096바이트이고 파일의 위치 8192부터 한 페이지를 연결했다고 가정합니다. 파일은 그보다 충분히 깁니다.

반환받은 시작 주소에서 16바이트 떨어진 곳을 읽으면 파일 위치 8208의 바이트에 해당합니다. 리눅스에서 보통 파일의 매핑 시작 위치는 페이지 크기의 배수로 맞춰야 합니다.

매핑에 성공한 다음 파일 디스크립터를 닫더라도 이 주소 연결은 남아 있습니다. 주소 구간을 더 이상 쓰지 않을 때에는 매핑도 해제해야 합니다. 번호를 관리하는 일과 주소 공간을 관리하는 일을 구별해야 하는 이유입니다.
