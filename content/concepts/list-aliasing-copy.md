---
{
  "id": "list-aliasing-copy",
  "name": "리스트의 참조와 얕은 복사",
  "aliases": [
    "얕은 복사",
    "리스트 복사",
    "Shallow Copy",
    "객체 별칭"
  ],
  "tags": [
    "Python",
    "공유 참조",
    "중첩 리스트",
    "copy",
    "append",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬에서 리스트를 다른 이름에 대입하면 같은 리스트를 가리키며, 얕은 복사를 하면 바깥 리스트를 새로 만들고 안의 항목은 원래 객체를 가리킵니다.",
  "summary": "한쪽 목록을 고쳤는데 다른 쪽도 달라졌다면 어느 리스트를 변경했는지 확인하세요. 얕은 복사를 했어도 두 목록에 같은 하위 리스트가 들어 있을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "variable-assignment"
    },
    {
      "type": "prerequisite",
      "id": "ordered-list"
    },
    {
      "type": "related",
      "id": "function-parameters-return"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · copy — Shallow and deep copy operations",
      "url": "https://docs.python.org/3/library/copy.html",
      "checked": "2026-12-12",
      "scope": "단순 대입과 복사, 얕은 복사에서 내부 객체의 참조를 유지하는 방식"
    },
    {
      "title": "Python 3.14 · 5.1 More on Lists",
      "url": "https://docs.python.org/3.14/tutorial/datastructures.html",
      "checked": "2026-12-12",
      "scope": "append의 항목 추가와 list.copy의 얕은 복사"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명·예시·회상 문답을 작성하고 공식 문서와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파이썬에서 a = [[1], [2]]와 b = a.copy()를 차례로 실행합니다. 이어 b[0].append(3)을 실행하고 b[1] = [9]로 바꾸면 a와 b에는 각각 무엇이 들어 있나요?",
    "answer": "a는 [[1, 3], [2]]이고 b는 [[1, 3], [9]]입니다. 첫 하위 리스트는 공유하므로 양쪽에서 3이 보입니다. 두 번째 항목은 b의 바깥 리스트에서만 새 객체로 교체했습니다."
  },
  "comparisonTable": {
    "caption": "새로 만든 두 날의 일정에서 각 변경을 독립적으로 수행",
    "columns": [
      "초안 생성",
      "초안에 셋째 날 추가",
      "첫날 목록에 서점 추가"
    ],
    "rows": [
      [
        "draft = plan",
        "원본에도 추가",
        "원본에도 추가"
      ],
      [
        "draft = plan.copy()",
        "원본 그대로",
        "원본에도 추가"
      ]
    ]
  }
}
---

여행 계획을 날짜별로 나눠 파이썬 리스트 plan = [["시장"], ["공원"]]에 담았습니다. 첫 번째 하위 리스트가 첫날 일정입니다. 원본과 초안을 따로 편집하고 싶어 우선 draft = plan을 시도합니다.

이 상태에서 draft.append(["극장"])을 실행하면 plan에서도 셋째 날이 보입니다. 두 이름이 같은 바깥 리스트를 가리키고 append는 그 리스트의 끝에 항목을 추가합니다.

처음 두 날의 계획으로 돌아가 이번에는 draft = plan.copy()를 실행합니다. 이제 draft에 셋째 날을 추가해도 plan에는 원래 두 날만 남습니다. 바깥 리스트를 새로 만들었기 때문입니다.

다만 draft[0].append("서점")은 첫날 일정 자체를 바꿉니다. 첫 하위 리스트는 여전히 공유하므로 plan에서도 서점이 보입니다. 날짜별 일정까지 따로 편집하려면 이 예에서는 각 날의 리스트도 복사해야 합니다.
