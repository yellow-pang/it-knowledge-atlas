---
{
  "id": "py-mutable-default",
  "name": "변경 가능한 기본 인수의 공유",
  "aliases": [
    "Mutable default argument",
    "가변 기본값"
  ],
  "tags": [
    "Python",
    "공유 상태"
  ],
  "domains": [
    "programming"
  ],
  "definition": "변경 가능한 기본 인수의 공유는 여러 함수 호출이 기본값으로 저장된 같은 객체를 사용하면서 앞선 호출의 변경이 이어지는 현상입니다.",
  "summary": "파이썬 함수의 기본값 자리에 빈 리스트를 써도 매번 새로 비워지지 않습니다. 새 목록이 필요한 순간이 함수 정의 시점인지 각 호출 시점인지 구분합니다.",
  "relations": [
    {
      "id": "py-default-argument",
      "type": "prerequisite"
    },
    {
      "id": "py-list-growth",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · More Control Flow Tools",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "checked": "2026-12-12",
      "scope": "기본 리스트의 재사용과 None을 이용한 호출별 생성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "각 호출에 새 목록이 필요한데 기본 리스트에 계속 항목이 쌓입니다. 함수 안에서 if not history로 검사하는 방식과 is None으로 검사하는 방식은 빈 리스트를 직접 넘겼을 때 어떻게 다른가요?",
    "answer": "빈 리스트는 거짓으로 평가되므로 not history 조건에서는 새 목록으로 바뀔 수 있습니다. is None은 직접 전달받은 빈 리스트를 그대로 사용합니다."
  }
}
---

최근 검색어를 담는 함수 add(word, history=[])가 history.append(word)를 실행하고 목록 길이를 돌려줍니다. 두 사용자의 요청이 같은 함수로 들어옵니다.

처음 add("바다")는 1을 돌려줍니다. 이어 add("산")을 부르면 2가 됩니다. 인수가 생략될 때 두 호출 모두 함수 정의에 저장된 리스트를 사용했기 때문입니다. 검색어가 사용자별로 분리되지 않았습니다.

기본값을 None으로 두고 함수 안에서 history is None일 때 history = []를 실행하면 생략한 호출마다 새 리스트를 만듭니다. 사용자가 직접 빈 리스트를 넘긴 경우에는 그 리스트에 추가하므로 전달한 쪽도 결과를 볼 수 있습니다.
