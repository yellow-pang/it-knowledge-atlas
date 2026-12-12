---
{
  "id": "path-resolution",
  "name": "디렉터리 경로 탐색",
  "aliases": [
    "Path Resolution",
    "경로명 해석"
  ],
  "tags": [
    "탐색 권한",
    "디렉터리 항목"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "경로 탐색은 운영체제가 출발 디렉터리부터 이름을 한 단계씩 찾아 최종 대상에 이르는 과정입니다.",
  "summary": "파일을 열려면 그 앞에 놓인 디렉터리도 지나갈 수 있어야 합니다. 마지막 파일만 살펴보면 이름 누락과 중간 경로 문제를 구별하기 어렵습니다.",
  "relations": [
    {
      "id": "absolute-relative-path",
      "type": "prerequisite"
    },
    {
      "id": "authorization",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · path_resolution(7)",
      "url": "https://man7.org/linux/man-pages/man7/path_resolution.7.html",
      "scope": "중간 경로 요소 탐색과 EACCES·ENOENT·ENOTDIR 구별",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "/media/raw/p.png를 찾는데 raw가 압축 파일입니다. p.png만 새로 만들면 해결될까요? 어느 요소를 확인해야 하나요?",
    "answer": "raw에서 더 내려갈 수 없으므로 파일 생성만으로 해결되지 않습니다. 먼저 경로 중간의 raw가 실제 디렉터리를 가리키는지 확인해야 합니다."
  }
}
---

성적 요약 프로그램이 /school/2026/math.csv를 엽니다. 파일 읽기를 허용받았지만 이보다 먼저 루트에서 school을, 그 안에서 2026을 찾아야 합니다. 각 중간 디렉터리에서 다음 이름을 탐색할 수 있어야 합니다.

school까지는 지나갔는데 2026이라는 이름이 없다면 해당 항목이 없다는 오류가 납니다. 같은 이름의 일반 파일이 있다면 그 아래로 내려갈 수 없어 디렉터리가 아니라는 오류가 납니다.

2026이 실제 디렉터리라도 그 안의 이름을 찾을 권한이 없으면 접근이 거부됩니다. 운영 기록에 오류 종류와 어느 단계까지 확인했는지를 나누어 적으면 엉뚱한 파일을 다시 만드는 일을 줄일 수 있습니다.
