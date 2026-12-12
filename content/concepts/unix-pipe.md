---
{
  "id": "unix-pipe",
  "name": "프로세스 사이의 파이프",
  "aliases": [
    "Unix Pipe",
    "익명 파이프"
  ],
  "tags": [
    "프로세스 간 통신",
    "바이트 스트림"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "파이프는 한쪽에서 쓰고 반대쪽에서 읽는 순서로 프로세스 사이에 바이트를 전달하는 운영체제의 통신 통로입니다.",
  "summary": "쓴 호출 횟수와 읽은 호출 횟수는 일치하지 않을 수 있습니다. 각 기록의 길이나 끝을 알아야 한다면 통로를 사용하는 프로그램끼리 규칙을 정합니다.",
  "relations": [
    {
      "id": "file-descriptor",
      "type": "prerequisite"
    },
    {
      "id": "parent-child-process",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · pipe(7)",
      "url": "https://man7.org/linux/man-pages/man7/pipe.7.html",
      "scope": "단방향 바이트 흐름과 메시지 경계 부재",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 번에 나눠 쓴 A와 BC가 한 번에 ABC로 도착했습니다. 두 기록으로 확실히 구분하려면 무엇이 더 필요할까요?",
    "answer": "파이프만으로 쓰기 경계를 되찾을 수 없습니다. 각 항목 앞에 길이를 넣거나 내용과 구별되는 구분자를 약속해야 합니다."
  }
}
---

자료 수집기가 영문자 AB와 CDE를 두 번에 나누어 파이프에 씁니다. 분석기가 읽기 전에 다섯 바이트가 모두 도착했습니다. 분석기는 한 번에 세 바이트씩 요청합니다.

처음에 ABC, 다음에 DE를 받아도 이상하지 않습니다. 파이프는 기록마다 봉투를 씌우지 않고 바이트가 놓인 순서를 보존합니다. 한 번 읽었다고 한 기록을 다 받았다고 볼 수 없습니다.

각 기록이 한 줄이고 내용에 줄바꿈이 들어가지 않는다면 기록 끝에 줄바꿈을 붙일 수 있습니다. 분석기는 줄바꿈까지 모아 한 건을 처리하고 그 뒤에 남은 조각은 다음 읽기와 합쳐야 합니다.
