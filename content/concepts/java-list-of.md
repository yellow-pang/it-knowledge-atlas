---
{
  "id": "java-list-of",
  "name": "변경할 수 없는 리스트 생성",
  "aliases": [
    "List.of",
    "자바 수정 불가 목록"
  ],
  "tags": [
    "Java",
    "리스트 생성"
  ],
  "domains": [
    "programming"
  ],
  "definition": "List.of는 주어진 항목을 순서대로 담고 추가와 삭제, 기존 항목 교체를 허용하지 않는 리스트를 만듭니다.",
  "summary": "목록의 구성을 고정하는 것과 그 안의 객체가 바뀌지 않는 것은 서로 다른 조건입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ordered-list"
    },
    {
      "id": "java-arrays-as-list",
      "type": "compare"
    },
    {
      "id": "java-string-builder",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.List",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html",
      "checked": "2026-12-12",
      "scope": "List.of의 변경 연산 제한과 null 요소 금지 및 가변 요소의 영향"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "List.of(\"독서\", \"독서\")처럼 같은 문자열을 두 번 주면 하나만 저장될까요?",
    "answer": "리스트는 중복을 허용합니다. 두 항목이 순서대로 남아 길이는 2입니다."
  }
}
---

진행 단계 세 개를 List.of("접수", "검토", "완료")로 만들어 여러 화면에 전달합니다. 한 화면이 가운데 문구를 바꾸려고 set(1, "처리")을 호출하면 UnsupportedOperationException이 발생합니다.

이 경우에는 항목도 바뀌지 않는 문자열이므로 문구 자체가 달라질 걱정이 없습니다. 하지만 StringBuilder인 label을 List.of(label)에 담았다면 label.append(" 중")을 실행한 결과가 목록에서도 보입니다. 기존 항목의 참조를 교체하지 않았기 때문입니다.

목록을 만들 때 null 항목도 허용되지 않습니다. 단계 이름을 나중에 채울 생각으로 null을 넣으면 생성 중에 실패하므로 이름이 정해지지 않은 상태를 어떻게 표현할지 먼저 결정합니다.
