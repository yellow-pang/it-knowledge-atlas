---
{
  "id": "positional-read",
  "name": "위치를 지정한 읽기",
  "aliases": [
    "pread",
    "Positional Read"
  ],
  "tags": [
    "임의 접근",
    "파일 위치"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "pread는 현재 파일 위치를 바꾸지 않고 호출자가 지정한 바이트 위치부터 읽는 리눅스 시스템 호출입니다.",
  "summary": "한 작업이 파일을 순차로 읽는 동안 다른 작업이 같은 열린 파일의 특정 부분만 살펴볼 수 있습니다. 위치 이동과 읽기를 분리하면 그 사이에 다른 작업이 끼어들 수 있습니다.",
  "relations": [
    {
      "id": "file-seek",
      "type": "prerequisite"
    },
    {
      "id": "thread",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · pread(2)",
      "url": "https://man7.org/linux/man-pages/man2/pread.2.html",
      "scope": "명시한 위치에서 읽고 기존 파일 오프셋을 유지하는 성질",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "순차 읽기 위치가 50입니다. pread로 위치 200에서 8바이트를 읽은 다음 같은 번호로 read를 호출합니다. 중간에 다른 작업이 없을 때 시작 위치는 어디인가요?",
    "answer": "50에서 읽기 시작합니다. pread에 넘긴 200과 실제 읽은 8바이트 모두 기존 순차 위치를 바꾸지 않습니다."
  }
}
---

음성 편집기가 재생을 위해 파일을 앞에서부터 읽고 있습니다. 현재 위치는 800입니다. 화면에 파형을 그리는 작업은 같은 파일의 100번 위치부터 20바이트만 필요합니다.

같은 파일 설명을 공유하는 두 작업이 lseek와 read를 섞어 쓰면 파형을 그리려고 이동한 위치에서 재생 작업이 읽기 시작할 수도 있습니다. 파형 작업이 pread로 위치 100을 지정하면 재생 위치 800이 유지됩니다.

파일이 짧으면 실제 반환량은 20보다 적을 수 있습니다. 또한 다른 프로그램이 내용을 고치는 동안 특정 위치에서 읽었다는 사실만으로 한 시점의 일관된 사본을 얻을 수 있는 것은 아닙니다.
