---
{
  "id": "java-objects-equals",
  "name": "null을 허용하는 동등성 비교",
  "aliases": [
    "Objects.equals",
    "자바 널 안전 비교"
  ],
  "tags": [
    "Java",
    "객체 비교"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Objects.equals는 자바 참조값 두 개를 받아 null 여부를 고려한 뒤 동등성을 판정하는 정적 메서드입니다.",
  "summary": "값이 비어 있을 수 있는 자료에서 비교를 시작할 객체가 없는 경우도 다룰 수 있습니다.",
  "relations": [
    {
      "id": "java-string-equals",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.Objects",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Objects.html",
      "checked": "2026-12-12",
      "scope": "양쪽 인수가 null인 경우와 하나만 null인 경우의 동등성 판정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "별명을 비워 둔 null과 사용자가 직접 저장한 빈 문자열 \"\"을 Objects.equals로 비교하면 어떻게 될까요?",
    "answer": "한쪽은 문자열이고 다른 쪽은 null이라 결과는 거짓입니다. 두 표현을 합치려면 별도의 입력 규칙이 필요합니다."
  }
}
---

신청자가 선택한 소속을 수정하기 전후로 비교합니다. 선택하지 않았다면 null로 보관합니다. 이전 값 old가 null일 때 old.equals(now)를 부르면 메서드를 실행할 대상이 없어 NullPointerException이 납니다.

Objects.equals(old, now)는 두 값이 모두 null이면 참입니다. 한쪽만 null이고 다른 쪽이 문자열이면 거짓입니다. 양쪽이 일반 문자열일 때는 문자열이 제공하는 동등성 비교를 따릅니다.

기존 선택과 현재 선택이 같은지 보는 일에는 이 규칙이 맞습니다. 다만 두 사람이 같은 소속에 속하는지 묻는다면 둘 다 소속을 입력하지 않았다는 사실을 같은 소속이라는 근거로 쓸 수 없습니다. 먼저 소속이 존재하는지 검사합니다.
