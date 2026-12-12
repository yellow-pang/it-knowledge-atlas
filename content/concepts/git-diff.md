---
{
  "id": "git-diff",
  "name": "두 버전 사이의 차이",
  "aliases": [
    "git diff"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "git diff는 두 상태를 비교해 어느 줄이 추가되고 사라졌는지 보여 줍니다.",
  "summary": "옵션 없이 실행하면 인덱스와 작업 트리를 비교합니다. 다음 커밋에 들어갈 변경은 현재 커밋과 인덱스를 비교해 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-stage"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-diff Documentation",
      "url": "https://git-scm.com/docs/git-diff",
      "checked": "2026-12-12",
      "scope": "작업 트리, 인덱스와 커밋 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "등록 뒤 파일을 처음 값 5로 다시 고쳤습니다. git diff HEAD가 비어도 다음 커밋에 7이 들어갈 수 있을까요?",
    "answer": "인덱스에 7이 남아 있으므로 가능합니다. 현재 커밋과 작업 트리만 같아진 상황이며 등록된 차이는 따로 보아야 합니다."
  },
  "comparisonTable": {
    "caption": "할인율 변경을 보는 기준",
    "columns": [
      "명령",
      "기준",
      "비교 대상"
    ],
    "rows": [
      [
        "git diff",
        "등록한 7",
        "작업 중인 8"
      ],
      [
        "git diff --cached",
        "커밋한 5",
        "등록한 7"
      ],
      [
        "git diff HEAD",
        "커밋한 5",
        "작업 중인 8"
      ]
    ]
  }
}
---

기준 커밋에서 할인율은 5입니다. 7로 고쳐 등록한 뒤 다시 8로 고쳤습니다. 세 상태의 숫자가 모두 다르므로 어느 두 상태를 비교하는지에 따라 세 가지 답이 나옵니다.

git diff는 7에서 8로 달라진 부분을 보여 줍니다. git diff --cached는 5에서 7로 바뀐 부분을 보여 줍니다. git diff HEAD에서는 5와 8을 비교하므로 중간값 7이 보이지 않습니다.

옵션 없이 실행한 결과가 비었다고 해서 커밋할 변경이 없다고 판단할 수 없습니다. 미추적 파일도 일반적인 차이 출력에 나타나지 않으므로 전체 상태와 함께 확인합니다.
