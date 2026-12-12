---
{
  "id": "uvx-tool",
  "name": "uvx의 독립 실행 환경",
  "aliases": [
    "uvx",
    "uv tool run",
    "Python CLI"
  ],
  "tags": [
    "2026 기술 실습",
    "Python 환경 실습",
    "Star 실습",
    "스타 실습",
    "uv",
    "astral-sh/uv"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "uvx는 프로젝트의 Python 환경과 분리된 도구 환경에서 명령줄 프로그램을 실행하는 uv 명령입니다.",
  "summary": "폴더의 글자 수만 세는 도구와 프로젝트 안의 함수를 직접 불러오는 검사는 필요한 환경이 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "uv-lockfile"
    },
    {
      "type": "compare",
      "id": "uv-environment-sync"
    },
    {
      "type": "related",
      "id": "prettier"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "uv · Tools",
      "url": "https://docs.astral.sh/uv/concepts/tools/",
      "checked": "2026-12-12",
      "scope": "uvx와 uv tool run의 관계와 프로젝트에서 분리된 도구 실행 환경"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "uvx로 도구를 실행한 뒤 프로젝트 코드에서 그 도구의 패키지를 가져오지 못했습니다. 무엇을 혼동한 걸까요?",
    "answer": "별도 도구 환경과 프로젝트 환경을 혼동했습니다. 코드에서 필요한 패키지는 프로젝트 의존성으로 관리하고 해당 환경에서 실행합니다."
  }
}
---

프로젝트의 텍스트 파일을 읽고 줄 길이만 검사하는 도구를 시험합니다. 이 도구가 프로젝트 패키지를 불러올 필요가 없다면 도구 자체의 의존성만 준비해도 됩니다.

uvx는 uv tool run의 짧은 표기입니다. 별도 도구 환경을 이용하므로 도구가 실행됐다고 해서 그 패키지가 프로젝트 환경에 추가된 것은 아닙니다.

반면 테스트가 프로젝트 모듈을 직접 가져와야 한다면 프로젝트 환경에서 해당 모듈과 테스트 도구를 함께 쓸 수 있게 준비하고 uv run으로 실행하는 방법을 고려합니다.

파일에 접근하는 일과 Python에서 패키지를 가져오는 일을 구분하세요. 환경이 나뉘어도 도구가 같은 작업 폴더의 파일을 읽거나 쓸 수 있습니다.
