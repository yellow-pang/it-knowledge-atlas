---
{
  "id": "system-call",
  "name": "시스템 호출",
  "aliases": [
    "System Call",
    "시스템 콜",
    "시스템콜",
    "시스템호출"
  ],
  "tags": [
    "커널",
    "파일 읽기",
    "read"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "시스템 호출은 실행 중인 프로그램이 운영체제의 핵심 부분인 커널에 파일 읽기 같은 서비스를 요청하는 방법입니다.",
  "summary": "책 제목을 정렬하는 계산은 프로그램 자체에서 할 수 있습니다. 파일에서 제목을 더 읽으려면 커널에 요청하고 실제로 받은 데이터의 양을 확인해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "file-descriptor"
    },
    {
      "type": "related",
      "id": "process-state"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · syscalls(2)",
      "url": "https://man7.org/linux/man-pages/man2/syscalls.2.html",
      "checked": "2026-12-12",
      "scope": "DESCRIPTION 절의 사용자 프로그램과 커널 사이 인터페이스, 라이브러리 래퍼"
    },
    {
      "title": "Linux man-pages · read(2)",
      "url": "https://man7.org/linux/man-pages/man2/read.2.html",
      "checked": "2026-12-12",
      "scope": "읽기 요청 크기와 반환값, 파일 끝과 일부 읽기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "리눅스에서 8바이트씩 일반 파일을 차례로 읽었습니다. read가 8, 3, 0을 반환했다면 읽은 양은 얼마인가요? 마지막 두 반환값은 무엇을 뜻하나요?",
    "answer": "총 11바이트입니다. 두 번째에는 요청한 크기보다 적은 3바이트를 받았고, 세 번째에는 파일 끝에 도달했습니다. 3바이트만 받은 것 자체가 읽기 오류를 뜻하지는 않습니다."
  }
}
---

독서 기록 파일을 연 프로그램이 끝부분을 읽는 상황입니다. 리눅스에서 파일을 가리키는 번호가 3이고, 아직 읽지 않은 데이터는 6바이트 남았습니다.

프로그램은 읽은 내용을 받을 메모리 공간을 마련하고 read 함수에 파일 번호 3, 공간의 위치, 읽을 최대 크기 10바이트를 넘깁니다. 이 함수가 커널에 읽기를 요청합니다.

커널이 남은 데이터를 모두 전달하면 반환값은 6입니다. 요청한 크기는 상한이므로 프로그램은 앞의 6바이트까지만 이번에 받은 내용으로 처리해야 합니다.

파일이 그대로이고 같은 위치에서 이어서 다시 10바이트를 요청하면 이번에는 0을 받습니다. 일반 파일에서 이렇게 끝에 도달한 경우와 읽기 오류로 함수가 음수를 반환하는 경우를 구별해야 합니다.
