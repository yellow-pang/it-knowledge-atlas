---
{
  "id": "java-arrays-as-list",
  "name": "배열을 공유하는 고정 크기 리스트",
  "aliases": [
    "Arrays.asList",
    "배열 기반 리스트 뷰"
  ],
  "tags": [
    "Java",
    "리스트 생성"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Arrays.asList는 전달받은 참조형 배열과 저장 공간을 공유하는 고정 크기 리스트를 반환합니다.",
  "summary": "항목을 바꾸는 동작과 항목 수를 바꾸는 동작에 허용되는 범위가 다릅니다.",
  "relations": [
    {
      "id": "array",
      "type": "prerequisite"
    },
    {
      "id": "list-aliasing-copy",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.Arrays",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html",
      "checked": "2026-12-12",
      "scope": "배열에 연결된 고정 크기 목록의 변경 가능 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "Arrays.asList로 만든 세 자리 목록에서 기존 값을 교체한 뒤 맨 끝 항목을 제거하면 어디에서 실패하나요?",
    "answer": "교체는 세 자리를 유지하므로 가능합니다. 제거는 크기를 줄여야 하므로 실패합니다."
  }
}
---

두 교대 근무자의 이름을 String 배열 names에 "봄", "여름" 순으로 보관합니다. List를 받는 표시 함수에도 같은 명단을 넘기려고 shifts = Arrays.asList(names)로 목록을 얻습니다.

shifts.set(1, "가을")을 실행하면 names[1]에서도 "가을"을 읽습니다. 반대로 names[0]을 "겨울"로 고치면 shifts.get(0)도 "겨울"입니다. 두 방향에서 같은 자리를 사용하기 때문입니다.

세 번째 근무자를 넣으려고 shifts.add("새봄")을 호출하면 UnsupportedOperationException이 발생합니다. 배열의 고정된 길이를 늘릴 수 없기 때문입니다. 인원수도 바뀐다면 처음부터 크기를 바꿀 수 있는 목록에 항목을 옮겨 담습니다.
