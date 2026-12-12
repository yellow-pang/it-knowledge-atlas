---
{
  "id": "absolute-relative-path",
  "name": "절대 경로와 상대 경로",
  "aliases": [
    "Absolute Path",
    "Relative Path"
  ],
  "tags": [
    "경로명",
    "루트 디렉터리"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "리눅스에서 절대 경로는 프로세스의 루트 디렉터리부터, 상대 경로는 기준 디렉터리부터 찾는 파일 이름입니다.",
  "summary": "경로의 첫 문자가 빗금이면 루트에서 탐색을 시작합니다. 맨 앞의 빗금 하나만 달라져도 같은 이름이 다른 파일을 가리킬 수 있습니다.",
  "relations": [
    {
      "id": "secondary-storage",
      "type": "prerequisite"
    },
    {
      "id": "file-descriptor",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · path_resolution(7)",
      "url": "https://man7.org/linux/man-pages/man7/path_resolution.7.html",
      "scope": "경로의 첫 문자와 탐색을 시작하는 디렉터리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "작업 디렉터리가 /opt/app일 때 logs/a와 /logs/a는 각각 어디를 가리키나요? 작업 디렉터리만 바꾸면 어느 쪽이 영향을 받나요?",
    "answer": "각각 /opt/app/logs/a와 /logs/a입니다. 같은 루트에서 작업 디렉터리만 바꾸면 상대 경로인 logs/a의 기준만 달라집니다."
  }
}
---

보고서 프로그램이 data/day.csv를 읽습니다. 현재 작업 디렉터리가 /srv/report라면 보통 이 이름은 /srv/report/data/day.csv를 가리킵니다. 지금은 중간에 다른 경로로 이어지는 링크가 없다고 가정합니다.

개발자가 경로를 /data/day.csv로 고쳤습니다. 이번에는 report 아래를 거치지 않고 루트 바로 밑에서 data를 찾습니다. 프로그램 파일이 어디에 저장돼 있든 이 선택은 첫 문자로 결정됩니다.

컨테이너처럼 프로세스마다 보이는 루트가 다르면 절대 경로가 같아도 같은 파일이라고 단정할 수 없습니다. 오류를 재현할 때는 이름과 함께 어떤 환경에서 어디를 기준으로 읽었는지도 적습니다.
