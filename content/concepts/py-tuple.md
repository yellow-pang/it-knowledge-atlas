---
{
  "id": "py-tuple",
  "name": "튜플과 고정된 항목",
  "aliases": [
    "Python tuple",
    "불변 튜플"
  ],
  "tags": [
    "Python",
    "순서형"
  ],
  "domains": [
    "programming"
  ],
  "definition": "튜플은 순서가 있는 여러 항목을 담으며 만들어진 뒤에는 각 자리의 항목을 바꿀 수 없는 파이썬 자료형입니다.",
  "summary": "좌표처럼 위치마다 의미가 있고 구성 자체가 고정된 자료에 쓸 수 있습니다. 안에 든 객체까지 모두 바뀌지 않는다고 가정하면 안 됩니다.",
  "relations": [
    {
      "id": "list-aliasing-copy",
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
      "title": "Python 3 · Data Structures",
      "url": "https://docs.python.org/3/tutorial/datastructures.html",
      "checked": "2026-12-12",
      "scope": "튜플을 만드는 쉼표와 항목 변경 제한, 내부에 담긴 가변 객체"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "t = ([\"원고\"],)입니다. t[0].append(\"검토\")와 t[0] = [\"완료\"] 중 어느 작업이 가능하며 그 이유는 무엇인가요?",
    "answer": "append는 같은 리스트의 내용을 바꾸므로 가능합니다. 리스트를 다른 리스트로 교체하는 두 번째 대입은 튜플의 자리를 바꾸므로 실패합니다."
  }
}
---

전시관 좌석을 구역 "B"와 번호 12로 나타냅니다. seat = ("B", 12)라면 seat[0]은 구역, seat[1]은 번호입니다. 좌석을 바꾸려면 새 튜플을 만들 수 있습니다.

기존 seat[1]에 13을 대입하면 오류가 납니다. 그런데 ("B", [12, 13])처럼 둘째 자리에 가변 리스트를 넣었다면 그 리스트에 14를 추가할 수 있습니다. 둘째 자리가 여전히 같은 리스트를 가리키기 때문입니다.

구역만 담는 자료를 만들 때도 주의합니다. ("B")는 문자열을 괄호로 묶었을 뿐입니다. 항목이 하나인 튜플은 ("B",)처럼 쉼표를 붙여 표현합니다.
