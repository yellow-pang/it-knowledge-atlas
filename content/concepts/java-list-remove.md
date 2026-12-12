---
{
  "id": "java-list-remove",
  "name": "정수 리스트의 remove 선택",
  "aliases": [
    "Java List.remove",
    "자바 메서드 오버로딩"
  ],
  "tags": [
    "Java",
    "리스트 삭제"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바 List의 remove는 인수 타입에 따라 특정 위치의 항목을 빼거나 주어진 값과 일치하는 첫 항목을 지웁니다.",
  "summary": "정수 목록에서 숫자를 그대로 넘기면 그 숫자가 위치로 해석될 수 있습니다.",
  "relations": [
    {
      "id": "ordered-list",
      "type": "prerequisite"
    },
    {
      "id": "java-list-of",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.List",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html",
      "checked": "2026-12-12",
      "scope": "인덱스로 삭제하는 remove와 첫 일치 객체를 삭제하는 remove"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "변경 가능한 [10, 20]에 remove(10)과 remove(Integer.valueOf(10))을 독립적으로 적용하면 어떤 차이가 있나요?",
    "answer": "앞은 위치 10이 없어 예외가 납니다. 뒤는 값 10이 있으므로 참을 반환하고 [20]을 남깁니다."
  }
}
---

변경 가능한 List<Integer>에 대기 번호 [2, 8, 5, 2]를 담았습니다. 2번 고객을 지우려고 remove(2)를 호출하면 0부터 센 위치 2의 값인 5를 꺼냅니다. 번호 2는 두 개 다 남습니다.

처음 목록에서 remove(Integer.valueOf(2))를 호출하면 객체를 받는 메서드가 선택됩니다. 앞에서 만난 2를 지워 [8, 5, 2]가 되고 실제로 삭제했으므로 참을 반환합니다.

찾는 값이 없을 때도 두 방식이 다릅니다. 위치가 범위를 벗어나면 예외가 나고, 일치하는 객체가 없으면 거짓이 돌아옵니다. 호출한 뒤 필요한 정보가 지운 항목 자체인지, 삭제의 성공 여부인지 확인합니다.
