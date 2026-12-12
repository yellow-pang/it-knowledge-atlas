---
{
  "id": "working-directory",
  "name": "프로세스의 작업 디렉터리",
  "aliases": [
    "Current Working Directory",
    "CWD"
  ],
  "tags": [
    "chdir",
    "경로 해석"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "작업 디렉터리는 프로세스가 일반적인 상대 경로를 해석할 때 출발점으로 삼는 디렉터리입니다.",
  "summary": "같은 실행 파일을 다른 폴더에서 시작하면 설정이나 출력 파일의 위치도 달라질 수 있습니다. 자식 프로세스는 시작할 때 부모의 작업 디렉터리를 물려받습니다.",
  "relations": [
    {
      "id": "absolute-relative-path",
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
      "title": "Linux man-pages · chdir(2)",
      "url": "https://man7.org/linux/man-pages/man2/chdir.2.html",
      "scope": "현재 작업 디렉터리의 변경과 자식의 상속",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "/batch에서 자식을 만든 뒤 부모만 /done으로 옮겼습니다. 부모와 자식이 각각 out.txt를 만들면 어디에 생길까요?",
    "answer": "부모는 /done/out.txt에, 자식은 /batch/out.txt에 만듭니다. 이미 분리된 두 프로세스의 작업 디렉터리는 이후 독립적으로 바뀝니다."
  }
}
---

이미지를 변환하는 실행 파일은 /opt/tools에 있습니다. 터미널에서 /home/min/photos로 이동한 뒤 그 파일을 절대 경로로 실행합니다. 프로그램은 시작 직후 result.jpg를 상대 경로로 만듭니다.

프로그램이 작업 디렉터리를 그대로 뒀다면 사진 폴더에 결과가 생깁니다. 실행 파일을 찾아간 경로가 작업 디렉터리를 자동으로 바꾸지 않기 때문입니다.

변환 프로그램이 chdir로 작업 디렉터리를 /tmp로 옮긴 뒤 보조 프로그램을 자식으로 만들면 그 자식도 /tmp에서 출발합니다. 처음 명령을 내린 부모 터미널은 여전히 사진 폴더에 있습니다. 결과물을 찾을 때는 누가 언제 디렉터리를 바꿨는지 살펴봅니다.
