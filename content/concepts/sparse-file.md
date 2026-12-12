---
{
  "id": "sparse-file",
  "name": "희소 파일과 빈 구간",
  "aliases": [
    "Sparse File",
    "파일 홀"
  ],
  "tags": [
    "논리 크기",
    "할당 블록"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "희소 파일은 내용이 없는 일부 구간에 저장 블록을 할당하지 않고도 그 구간을 값이 0인 바이트들로 읽을 수 있는 파일입니다.",
  "summary": "파일의 논리적 길이와 실제로 할당한 저장 공간은 다를 수 있습니다. 먼 위치로 옮기는 일과 그 위치에 쓰는 일도 구별해야 합니다.",
  "relations": [
    {
      "id": "file-seek",
      "type": "prerequisite"
    },
    {
      "id": "secondary-storage",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · lseek(2)",
      "url": "https://man7.org/linux/man-pages/man2/lseek.2.html",
      "scope": "파일 끝을 넘는 탐색 뒤 쓰기와 빈 구간의 읽기",
      "checked": "2026-12-12"
    },
    {
      "title": "Linux man-pages · inode(7)",
      "url": "https://man7.org/linux/man-pages/man7/inode.7.html",
      "scope": "파일 크기와 할당 블록 수의 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "빈 일반 파일의 위치 4096에 네 바이트를 썼습니다. 파일 길이는 얼마이고 실제 할당량도 같은가요?",
    "answer": "길이는 4100바이트입니다. 앞부분을 희소 구간으로 두는지와 블록 크기에 따라 할당량은 달라지므로 길이만으로 계산할 수 없습니다."
  }
}
---

새로 만든 빈 파일에서 처음부터 1,000,000바이트 떨어진 위치로 이동합니다. 이동만 마친 상태에서는 파일 길이가 여전히 0입니다. 이제 그 자리에 한 바이트를 씁니다.

마지막 바이트의 위치가 1,000,000이므로 논리적 길이는 1,000,001입니다. 처음부터 그 직전까지 비어 있는 부분을 읽으면 숫자 0을 나타내는 문자 대신 값 자체가 0인 바이트가 나옵니다.

희소 저장을 지원하는 파일 시스템이라면 빈 구간 전체에 블록을 배정하지 않아도 됩니다. 복사 도구가 빈 구간까지 실제 바이트로 써 버리면 복사본은 같은 길이여도 훨씬 많은 공간을 차지할 수 있습니다.
