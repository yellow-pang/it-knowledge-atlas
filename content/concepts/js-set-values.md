---
{
  "id": "js-set-values",
  "name": "Set의 중복 판정",
  "aliases": [
    "JavaScript Set",
    "SameValueZero"
  ],
  "tags": [
    "JavaScript",
    "컬렉션"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 Set은 같은 것으로 판정한 값을 하나씩만 보관하고 등록된 순서로 순회할 수 있는 컬렉션입니다.",
  "summary": "객체를 담는지 객체에서 꺼낸 식별자를 담는지에 따라 서로 다른 항목 수가 달라집니다.",
  "relations": [
    {
      "id": "set",
      "type": "prerequisite"
    },
    {
      "id": "js-map-keys",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Global Objects.Set",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set",
      "checked": "2026-12-12",
      "scope": "SameValueZero 비교에 따른 중복 제거와 최초 등록 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "new Set([0, -0, \"0\", NaN, NaN])의 size는 얼마인가요?",
    "answer": "3입니다. 두 숫자 0은 합쳐지고 문자열 \"0\"은 따로 남으며 두 NaN도 한 항목으로 모입니다."
  }
}
---

독서 기록 세 건의 책 번호가 [4, 2, 4]입니다. new Set(ids)에 이 배열을 건네면 4가 처음 한 번만 들어가므로 size는 2입니다. 순회하면 작은 번호부터 정렬되지 않고 4 다음 2가 나옵니다.

세 건을 각각 새 객체로 만들어 그대로 넣으면 같은 책을 읽은 기록도 서로 다른 대상이므로 세 개가 남습니다. 읽은 책 수를 세기 위해서는 먼저 각 기록에서 책 번호를 꺼내는 단계를 거칩니다.

숫자 비교에도 차이가 있습니다. Set은 NaN이 여러 번 들어와도 한 항목으로 모읍니다. 잘못 변환된 점수가 몇 건이었는지 파악하려면 중복을 없애기 전에 세어 두어야 합니다.
