---
{
  "id": "java-string-builder",
  "name": "StringBuilder로 문구 조립하기",
  "aliases": [
    "Java StringBuilder",
    "변경 가능한 문자열 버퍼"
  ],
  "tags": [
    "Java",
    "문자열 조립"
  ],
  "domains": [
    "programming"
  ],
  "definition": "StringBuilder는 여러 조각을 순서대로 추가하거나 중간에 끼워 넣을 수 있는 자바의 변경 가능한 문자 시퀀스입니다.",
  "summary": "문구를 만드는 동안 바뀌는 객체와 특정 시점에 완성한 문자열을 구별합니다.",
  "relations": [
    {
      "id": "java-string-equals",
      "type": "prerequisite"
    },
    {
      "id": "for-loop-range",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.lang.StringBuilder",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/StringBuilder.html",
      "checked": "2026-12-12",
      "scope": "문자열 빌더에 append 및 insert로 내용을 붙이고 toString으로 읽는 동작"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "값이 \"2층\"인 빌더에 insert(0, \"동관 \")과 append(\" 안내\")를 순서대로 쓰면 무엇이 될까요?",
    "answer": "처음 위치에 건물 이름이 들어가고 끝에 용도가 붙어 \"동관 2층 안내\"가 됩니다."
  }
}
---

등산 안내에 출발지와 지나갈 장소를 하나씩 넣습니다. new StringBuilder("역")으로 만든 route에 route.append(" → 숲")을 실행하면 내용은 "역 → 숲"이 됩니다.

여기에서 route.toString()으로 첫 구간 안내를 저장합니다. 이어 route.append(" → 호수")를 호출하면 빌더에는 마지막 장소까지 들어가지만 먼저 저장한 문자열에는 호수가 붙지 않습니다. 문자열로 꺼내 둔 당시의 내용이 보존됩니다.

대신 같은 빌더를 다른 변수에 대입했다면 어느 쪽에서 수정해도 변경이 함께 보입니다. 다음 등산로를 만들 때 같은 빌더에 계속 추가하면 이전 경로도 남으므로 새 경로의 시작에서 내용을 어떻게 초기화할지 정해야 합니다.
