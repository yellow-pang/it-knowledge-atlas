---
{
  "id": "short-write",
  "name": "부분 쓰기와 남은 구간",
  "aliases": [
    "Partial Write",
    "Short Write"
  ],
  "tags": [
    "write",
    "버퍼 위치"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "부분 쓰기는 운영체제가 쓰도록 요청한 바이트 중 일부만 받아 그 수를 반환하는 경우입니다.",
  "summary": "다음 호출에서는 이미 처리한 구간을 건너뛰고 남은 길이를 전달해야 합니다. 같은 버퍼 전체를 다시 보내면 앞부분이 중복될 수 있습니다.",
  "relations": [
    {
      "id": "short-read",
      "type": "prerequisite"
    },
    {
      "id": "system-call",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · write(2)",
      "url": "https://man7.org/linux/man-pages/man2/write.2.html",
      "scope": "부분 쓰기 시 반환량과 뒤이은 쓰기 및 오류 가능성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "10바이트를 보내는 동안 첫 호출이 6, 다음 호출이 2를 반환했습니다. 버퍼의 맨 앞을 위치 0으로 두면 다음 시작 위치와 길이는 얼마인가요?",
    "answer": "총 8바이트를 처리했으므로 위치 8부터 2바이트를 더 씁니다. 두 번째 반환값만 보고 위치 2로 옮기면 이미 처리한 구간이 겹칩니다."
  }
}
---

전송하려는 원본은 여섯 바이트 ABCDEF입니다. 장치로 보내는 첫 write의 반환값이 4입니다. 이 호출은 네 바이트를 받아들였으므로 ABCD가 처리된 상태입니다.

다음 시작점은 버퍼 첫 위치에서 네 바이트 뒤인 E이고 남은 길이는 2입니다. 두 번째에도 한 바이트만 처리했다면 다시 위치를 한 칸 옮기고 F만 남깁니다. 처음부터 다시 보내면 ABCD가 두 번 들어갈 수 있습니다.

남은 수를 줄이는 절차는 양수 결과에 적용합니다. 오류나 진전이 없는 상황에서는 원인을 구별하고 중단 또는 대기 여부를 결정해야 합니다. 쓰기를 마친 데이터의 영구 보존 여부도 별도의 확인이 필요합니다.
