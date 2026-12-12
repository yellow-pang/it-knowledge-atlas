---
{
  "id": "java-hash-contract",
  "name": "동등성과 해시 코드의 약속",
  "aliases": [
    "equals와 hashCode",
    "Java hashCode contract"
  ],
  "tags": [
    "Java",
    "객체 설계"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바에서 equals로 동등하다고 판정한 두 객체는 hashCode를 호출했을 때 같은 정숫값을 반환해야 합니다.",
  "summary": "동등성에 영향을 주는 정보를 골라 해시 계산과 비교 규칙에 일관되게 적용합니다.",
  "relations": [
    {
      "id": "java-objects-equals",
      "type": "prerequisite"
    },
    {
      "id": "hash-collision",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.lang.Object",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html",
      "checked": "2026-12-12",
      "scope": "equals로 같은 객체가 같은 해시 코드를 가져야 하는 조건과 역의 불성립"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "모든 객체에서 hashCode가 1을 반환하면 동등한 두 객체의 해시가 같아야 한다는 조건을 위반할까요?",
    "answer": "그 조건은 만족합니다. 서로 다른 객체까지 전부 충돌하므로 해시로 후보를 좁히는 이점은 얻기 어렵습니다."
  }
}
---

도서관 카드를 나타내는 객체 두 개에 각각 회원 번호 32가 적혀 있습니다. 한쪽은 이름을 바꾸기 전 기록입니다. 회원 번호가 같으면 같은 회원으로 취급하도록 equals를 구현했습니다.

만약 hashCode에서 이름도 계산에 넣어 서로 다른 결과가 나왔다면 두 객체가 동등한데도 다른 해시 코드를 냅니다. 회원 번호만으로 동등성을 판단한다면 해시도 그 번호에 기초해 계산할 수 있습니다.

반대 방향은 성립하지 않습니다. 회원 번호의 마지막 한 자리만 해시로 쓰면 32번과 52번은 모두 2입니다. 같은 해시를 갖더라도 번호 전체를 비교하면 다른 사람임을 알 수 있습니다. 충돌이 많으면 추가 비교도 늘어날 수 있습니다.
