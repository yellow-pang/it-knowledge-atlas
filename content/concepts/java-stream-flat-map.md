---
{
  "id": "java-stream-flat-map",
  "name": "스트림의 일대다 변환",
  "aliases": [
    "Stream.flatMap",
    "스트림 펼치기"
  ],
  "tags": [
    "Java",
    "스트림"
  ],
  "domains": [
    "programming"
  ],
  "definition": "flatMap은 각 입력을 여러 값을 내놓을 수 있는 스트림으로 변환하고 그 안의 값들을 한 흐름으로 연결합니다.",
  "summary": "큰 묶음의 개수와 그 안에 있는 실제 항목의 개수가 다를 때 어떤 단위로 처리할지 선택합니다.",
  "relations": [
    {
      "id": "java-stream-terminal",
      "type": "prerequisite"
    },
    {
      "id": "java-stream-distinct",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.stream.Stream",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Stream.html",
      "checked": "2026-12-12",
      "scope": "입력마다 만든 하위 스트림의 내용을 하나로 연결하는 flatMap"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "상품 묶음의 크기가 2, 0, 4입니다. 세 목록을 flatMap으로 펼쳐 count를 호출하면 얼마인가요?",
    "answer": "각 묶음의 항목이 차례로 이어져 6입니다. 빈 묶음은 따로 자리를 차지하지 않습니다."
  }
}
---

세 학급의 신청 명단이 [["민", "준"], [], ["민"]]입니다. 반별 명단을 가진 목록 classes에서 classes.stream().count()는 세 반을 셉니다. 가운데 반은 신청자가 없어도 한 반입니다.

classes.stream().flatMap(List::stream)은 반마다 학생을 한 명씩 내보냅니다. 빈 반에서는 나오는 학생이 없습니다. 결과에 민, 준, 민이 차례로 들어옵니다. 이 예에서는 학생 수도 3이어서 개수만 보면 처리 단위가 바뀐 사실을 놓치기 쉽습니다.

반별 명단에 map(List::stream)을 적용하면 각 항목이 스트림인 구조가 남습니다. 전체 신청자 중 이름 종류를 알고 싶으면 먼저 flatMap으로 학생 이름을 꺼내고 distinct와 count를 차례로 적용해 2를 얻습니다.
