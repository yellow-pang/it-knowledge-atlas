---
{
  "id": "open-file-description",
  "name": "열린 파일 설명과 읽기 위치",
  "aliases": [
    "Open File Description",
    "열린 파일 기술 정보"
  ],
  "tags": [
    "파일 오프셋",
    "open"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "열린 파일 설명은 파일을 열 때 커널이 만들어 현재 위치와 열기 상태를 기록하는 객체입니다.",
  "summary": "디스크에 있는 파일 하나를 여러 번 열 수 있습니다. 각 호출이 만든 객체에 읽기 위치가 따로 있어 한쪽에서 읽은 만큼 다른 쪽도 건너뛰지는 않습니다.",
  "relations": [
    {
      "id": "file-descriptor",
      "type": "prerequisite"
    },
    {
      "id": "inode-number",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · open(2)",
      "url": "https://man7.org/linux/man-pages/man2/open.2.html",
      "scope": "open 호출마다 만드는 열린 파일 설명과 파일 위치 저장",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 파일을 각자 새로 연 두 작업이 있습니다. 첫 작업이 처음 30바이트를 다 읽고 나면 두 번째 작업은 어디에서 읽기 시작하나요?",
    "answer": "두 번째 작업은 첫 바이트부터 시작합니다. 각 열기 호출이 별도로 저장한 위치를 사용하기 때문입니다."
  }
}
---

파일에 영문자 ABCDEF가 차례로 들어 있습니다. 한 프로그램이 이 일반 파일을 읽기 전용으로 두 번 열어 번호 3과 4를 받았습니다. 두 번호가 가리키는 파일 내용은 같지만 시작할 때 위치를 기록하는 객체는 두 개입니다.

3번으로 두 바이트를 읽어 AB를 받으면 그쪽 위치는 처음부터 두 바이트만큼 앞으로 갑니다. 4번으로 한 바이트를 읽으면 첫 글자 A를 받습니다. 그다음 3번에서는 C를 읽습니다.

서로 다른 읽기 위치가 파일 내용의 독립성을 뜻하지는 않습니다. 다른 프로그램이 파일 자체를 수정하는 문제까지 고려한다면 읽기 위치와 별도로 어떤 버전의 내용을 읽을지 정해야 합니다.
