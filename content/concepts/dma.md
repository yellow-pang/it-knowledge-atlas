---
{
  "id": "dma",
  "name": "직접 메모리 접근",
  "aliases": [
    "DMA",
    "Direct Memory Access",
    "직접 메모리 액세스",
    "직접메모리접근"
  ],
  "tags": [
    "입출력",
    "데이터 전송",
    "DMA 제어기"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "직접 메모리 접근(DMA)은 CPU가 데이터를 하나씩 옮기는 대신 장치나 전용 제어기가 메모리와 데이터를 주고받는 방식입니다.",
  "summary": "전자책 한 장의 데이터를 읽을 때 CPU는 받을 위치와 양을 정해 전송을 맡길 수 있습니다. 전송을 맡긴 뒤에도 언제부터 그 데이터를 읽어도 되는지 확인해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "interrupt"
    },
    {
      "type": "related",
      "id": "main-memory"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "UIC Operating Systems · I/O Systems",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/13_IOSystems.html",
      "checked": "2026-12-12",
      "scope": "13.2.3 Direct Memory Access의 전송 설정·장치와 메모리 사이의 이동·완료 통지"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "4,096바이트를 DMA로 읽고 완료 인터럽트를 받습니다. 전송 전 CPU가 준비하는 정보, 전송 중 데이터를 옮기는 주체, 인터럽트의 역할을 차례로 설명하세요.",
    "answer": "CPU는 장치와 메모리 위치, 전송 크기를 지정합니다. DMA 제어기가 데이터를 옮기고, 인터럽트는 CPU가 완료 사실을 확인하고 필요한 후속 처리를 하도록 알립니다."
  }
}
---

전자책 그림의 앞부분 4,096바이트를 저장장치에서 메모리로 읽는다고 합시다. CPU가 한 바이트씩 장치에서 읽어 메모리에 써야 한다면 이 동작을 4,096번 반복합니다.

DMA를 쓰는 모형에서는 운영체제가 받을 공간을 준비합니다. CPU는 어느 장치에서 어디로 몇 바이트를 옮길지 DMA 제어기에 알려 줍니다.

제어기가 데이터를 순차적으로 메모리에 옮기는 동안 CPU는 이전 장의 글자 배치를 계산할 수 있습니다. 단, 새 그림을 받을 공간의 내용을 전송 도중에 완성된 그림으로 사용하면 안 됩니다.

전송이 끝나면 제어기가 인터럽트로 알릴 수 있습니다. DMA는 누가 데이터를 옮기는지, 인터럽트는 일이 끝났다는 사실을 어떻게 알리는지 설명합니다. 둘은 한 번의 읽기에서 함께 쓰일 수 있습니다.
