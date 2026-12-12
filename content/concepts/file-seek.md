---
{
  "id": "file-seek",
  "name": "파일 위치 지정",
  "aliases": [
    "lseek",
    "파일 탐색 위치"
  ],
  "tags": [
    "SEEK_SET",
    "SEEK_CUR",
    "SEEK_END"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "파일 위치 지정은 다음 순차 읽기나 쓰기가 시작될 지점을 바이트 단위로 옮기는 동작입니다.",
  "summary": "같은 수라도 처음, 현재 위치, 끝 가운데 어디에서 세는지에 따라 결과가 달라집니다. 위치만 바꿀 때는 중간의 데이터를 읽어 버릴 필요가 없습니다.",
  "relations": [
    {
      "id": "open-file-description",
      "type": "prerequisite"
    },
    {
      "id": "bit-byte",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · lseek(2)",
      "url": "https://man7.org/linux/man-pages/man2/lseek.2.html",
      "scope": "파일의 처음과 현재 위치 및 끝을 기준으로 오프셋을 바꾸는 방식",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "총 128바이트인 파일의 마지막 16바이트를 읽으려 합니다. 끝 기준 이동량과 처음 기준 위치가 각각 얼마인가요?",
    "answer": "끝 기준으로는 −16이고 처음 기준으로는 112입니다. 위치를 옮긴 뒤 별도의 읽기 호출에서 16바이트를 요청합니다."
  }
}
---

길이가 100바이트인 일반 파일에서 현재 위치는 30입니다. 리눅스의 lseek에서 SEEK_SET을 기준으로 10을 더하면 처음부터 열 바이트를 건너뛴 위치 10으로 이동합니다.

같은 출발점 30에서 SEEK_CUR를 기준으로 10을 더했다면 결과는 40입니다. 파일 뒤에 고정 길이의 색인이 12바이트 붙어 있다면 SEEK_END를 기준으로 12를 빼서 위치 88을 찾을 수 있습니다.

여기서 88은 마지막 바이트의 번호가 아니라 색인의 시작 위치입니다. 같은 방식은 중간 위치로 이동할 수 있는 대상에서만 쓸 수 있습니다. 순서대로 흘러오는 파이프에서는 이 호출로 뒤로 돌아갈 수 없습니다.
