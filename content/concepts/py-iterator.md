---
{
  "id": "py-iterator",
  "name": "반복자와 소진",
  "aliases": [
    "Python iterator",
    "이터레이터",
    "StopIteration"
  ],
  "tags": [
    "Python",
    "순회 상태"
  ],
  "domains": [
    "programming"
  ],
  "definition": "반복자는 다음에 꺼낼 항목을 기억했다가 요청할 때 하나씩 돌려주는 객체입니다.",
  "summary": "같은 목록으로 새 반복자를 만들면 처음부터 읽을 수 있지만 이미 사용한 반복자에 다시 요청하면 남은 항목부터 이어집니다. 어디까지 읽었는지가 반복자마다 저장됩니다.",
  "relations": [
    {
      "id": "for-loop-range",
      "type": "prerequisite"
    },
    {
      "id": "ordered-list",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Classes",
      "url": "https://docs.python.org/3/tutorial/classes.html",
      "checked": "2026-12-12",
      "scope": "iter와 next, 반복자의 위치 및 StopIteration"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 리스트 [5, 6]에서 iter를 두 번 호출해 a와 b를 만들었습니다. next(a), next(a), next(b)의 값과 지금 list(a)의 결과는 무엇인가요?",
    "answer": "5, 6, 5입니다. 두 반복자는 각자 위치를 관리합니다. a에서는 두 항목을 다 읽어 list(a)는 빈 리스트입니다."
  }
}
---

질문 제목 세 개가 titles = ["입력", "처리", "출력"]에 있습니다. 미리보기에서 첫 제목을 확인한 뒤 본 화면에서 모든 질문을 보여 주려고 합니다.

it = iter(titles)로 만든 반복자에서 next(it)를 호출하면 "입력"이 나옵니다. 이어 list(it)를 호출하면 ["처리", "출력"]만 담깁니다. 미리보기에서 첫 항목을 이미 소비했기 때문입니다.

여기서 next(it)를 또 부르면 StopIteration 예외가 납니다. for 문은 이 신호를 받아 반복을 마칩니다. 원래 리스트 자체에서는 어떤 제목도 지워지지 않았으므로 처음부터 보여 주려면 그 리스트로 다시 순회를 시작합니다.
