---
{
  "id": "tlb",
  "name": "주소 변환 캐시(TLB)",
  "aliases": [
    "Translation Lookaside Buffer",
    "주소 변환 버퍼",
    "주소변환캐시",
    "TLB"
  ],
  "tags": [
    "페이지 테이블",
    "프레임 번호",
    "주소 변환"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "주소 변환 캐시(TLB)는 가상 페이지 번호를 물리 메모리의 프레임 번호로 바꾸는 데 필요한 정보를 잠시 보관하는 장치입니다.",
  "summary": "같은 페이지 안의 여러 위치를 읽을 때는 페이지 번호가 같습니다. 첫 번째로 찾은 변환 정보를 다시 쓰면 매번 페이지 테이블을 확인하는 일을 줄일 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "virtual-memory"
    },
    {
      "type": "compare",
      "id": "cpu-cache"
    },
    {
      "type": "compare",
      "id": "page-fault"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "UIC Operating Systems · Main Memory",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/8_MainMemory.html",
      "checked": "2026-12-12",
      "scope": "페이징의 하드웨어 지원 절에서 TLB 적중과 실패 시 페이지 테이블 참조"
    },
    {
      "title": "UIC Operating Systems · Virtual Memory",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/9_VirtualMemory.html",
      "checked": "2026-12-12",
      "scope": "9.2 요구 페이징에서 메모리에 없는 페이지를 접근할 때의 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "페이지와 프레임 번호는 0부터 셉니다. 페이지 크기가 100바이트이고 가상 3번 페이지가 물리 8번 프레임에 있습니다. 빈 TLB로 가상 주소 320과 325를 차례로 읽고, 첫 변환 기록은 유지됩니다. 물리 주소와 TLB 결과를 설명하세요. 디스크 읽기가 필요한가요?",
    "answer": "320은 820으로 연결되며 처음에는 TLB 실패입니다. 325는 같은 페이지라 TLB에 적중해 825로 갑니다. 이미 메모리에 있으므로 해당 페이지를 디스크에서 읽을 필요가 없습니다."
  }
}
---

계산하기 쉽게 한 페이지를 100바이트로 가정합니다. 한 프로세스에서 가상 주소 320을 읽으려면 3번 페이지가 물리 메모리의 어느 구간에 있는지와 그 안에서의 위치 20을 알아야 합니다.

TLB에서 3번 페이지의 정보를 찾지 못하면 TLB 실패라고 합니다. 페이지 테이블을 보니 이미 8번 프레임에 있다면 시작점 800에 20을 더한 물리 주소 820으로 갑니다.

변환 정보를 TLB에 남겨 둡니다. 곧이어 가상 주소 325를 읽으면 같은 3번 페이지이므로 기록이 유효한 한 TLB에 적중합니다. 물리 주소는 825입니다.

첫 접근에서 TLB가 비어 있었어도 필요한 페이지는 이미 메모리에 있었습니다. 페이지가 실제로 메모리에 없어 발생하는 페이지 폴트와 TLB 실패는 이렇게 구분됩니다.
