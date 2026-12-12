---
{
  "id": "uv-lockfile",
  "name": "uv의 의존성 잠금 파일",
  "aliases": [
    "uv.lock",
    "pyproject.toml",
    "Astral uv"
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
  "definition": "uv.lock은 Python 프로젝트의 의존성 조건을 풀어 선택한 구체적인 패키지 버전과 환경별 적용 조건을 기록하는 파일입니다.",
  "summary": "프로젝트가 허용한 버전 범위와 실제로 선택한 버전을 나눠 기록합니다. 팀원이 다른 컴퓨터에서 실행할 때도 같은 선택을 다시 확인할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "py-module"
    },
    {
      "type": "compare",
      "id": "npm-lockfile"
    },
    {
      "type": "related",
      "id": "git-commit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "uv · Structure and files",
      "url": "https://docs.astral.sh/uv/concepts/projects/layout/",
      "checked": "2026-12-12",
      "scope": "pyproject.toml과 uv.lock의 역할, 환경 조건을 함께 담는 범용 잠금 파일"
    },
    {
      "title": "uv · Locking and syncing",
      "url": "https://docs.astral.sh/uv/concepts/projects/sync/",
      "checked": "2026-12-12",
      "scope": "잠금 파일이 맞지 않을 때 --locked 오류와 --frozen의 최신 여부 검사 생략"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "필요한 패키지를 추가했지만 잠금 파일 갱신을 잊었습니다. 자동으로 파일을 바꾸지 않고 누락을 발견하려면 어떤 옵션을 고를까요?",
    "answer": "--locked로 갱신 필요 여부를 검사합니다. --frozen은 최신 여부 확인을 생략하므로 이 목적에 맞지 않습니다."
  }
}
---

가상의 그래프 패키지 버전을 2 이상 3 미만으로 정했습니다. 월요일에는 2.1을 선택했지만 금요일에 새로 선택하면 2.2가 될 수도 있습니다. 범위만으로 당시 선택을 복원하기는 어렵습니다.

uv는 pyproject.toml 옆의 uv.lock에 해결된 의존성 정보를 기록합니다. 운영체제나 Python 버전에 따라 선택이 달라지는 경우도 함께 표현하므로 모든 기기에 똑같은 파일을 설치한다는 뜻은 아닙니다.

프로젝트 조건을 3 이상으로 바꾸고 예전 잠금 파일을 남겨 둔 경우를 생각해 봅시다. uv sync --locked는 잠금 파일을 갱신해야 하면 오류를 냅니다. --frozen은 현재 조건과 맞는지 확인하는 단계를 생략합니다.

공유할 실습 환경에서는 요구 조건과 잠금 파일의 변경을 함께 검토하세요. 검사 없이 설치가 끝났다고 해서 두 파일이 맞는다는 근거가 되지는 않습니다.
