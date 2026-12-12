---
{
  "id": "uv-environment-sync",
  "name": "uv sync와 uv run의 설치 범위",
  "aliases": [
    "uv sync",
    "uv run",
    "exact sync"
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
  "definition": "환경 동기화는 프로젝트가 선택한 패키지와 실제 환경에 설치된 패키지를 비교해 필요한 상태로 맞추는 과정입니다.",
  "summary": "실습에서는 잘 되던 코드가 새 환경에서는 실패한다면 우연히 남아 있던 패키지를 사용했는지 살펴보세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "uv-lockfile"
    },
    {
      "type": "related",
      "id": "npm-ci"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "uv · Locking and syncing",
      "url": "https://docs.astral.sh/uv/concepts/projects/sync/",
      "checked": "2026-12-12",
      "scope": "uv sync의 기본 exact 동작 및 uv run의 기본 inexact 동작과 --exact 옵션"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 코드가 기존 환경의 기본 uv run에서는 되고 깨끗한 환경에서는 C를 찾지 못합니다. 어떤 차이를 의심할까요?",
    "answer": "기존 환경에 선언하지 않은 C가 남았을 수 있습니다. 선택한 의존성 목록을 확인하고 별도 환경에서 정확히 맞춘 뒤 다시 시험합니다."
  },
  "comparisonTable": {
    "caption": "목록 밖 패키지 C가 있는 연습 환경",
    "columns": [
      "동작",
      "필요한 A와 B",
      "여분의 C"
    ],
    "rows": [
      [
        "기본 uv run",
        "설치 확인",
        "남을 수 있음"
      ],
      [
        "기본 uv sync",
        "설치 확인",
        "제거 대상"
      ],
      [
        "uv run --exact",
        "설치 확인",
        "제거 대상"
      ]
    ]
  }
}
---

가상의 연습 환경에 필요한 패키지가 A와 B뿐인데 이전 실습의 C도 깔려 있습니다. C는 다른 패키지가 요구하는 의존성에도 포함되지 않습니다.

기본 uv run은 실행에 필요한 패키지를 갖추면서 기존의 여분 패키지를 남길 수 있습니다. 따라서 코드가 C를 잘못 가져와도 내 컴퓨터에서는 오류가 드러나지 않을 수 있습니다.

기본 uv sync는 선택된 설치 목록에 없는 패키지를 제거하는 방식입니다. uv run --exact도 이 방식으로 맞춘 뒤 실행합니다. 비교할 때는 보존해야 할 도구가 없는 별도 연습 환경을 사용하세요.

새 환경에서 C가 필요하다는 사실을 확인했다면 프로젝트에 직접 필요한 항목인지 검토하고 요구 조건과 잠금 파일을 함께 갱신합니다.
