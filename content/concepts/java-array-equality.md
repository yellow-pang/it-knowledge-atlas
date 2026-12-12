---
{
  "id": "java-array-equality",
  "name": "자바 배열의 내용과 깊은 비교",
  "aliases": [
    "Arrays.equals",
    "Arrays.deepEquals"
  ],
  "tags": [
    "Java",
    "배열 비교"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Arrays.deepEquals는 두 객체 배열을 비교하면서 같은 위치에 배열이 있으면 그 배열 안의 값까지 대조합니다.",
  "summary": "중첩된 자료에서는 내용 비교가 어느 깊이까지 진행되는지에 따라 테스트 결과가 바뀝니다.",
  "relations": [
    {
      "id": "java-objects-equals",
      "type": "prerequisite"
    },
    {
      "id": "array",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.Arrays",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html",
      "checked": "2026-12-12",
      "scope": "일차원 배열 비교와 중첩 배열에서의 재귀적 요소 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서로 독립적으로 만든 int 배열 {4, 5} 두 개를 ==로 비교할 때와 Arrays.equals에 넘길 때 결과는 어떻게 다른가요?",
    "answer": "==는 다른 객체라서 거짓입니다. Arrays.equals는 길이와 각 위치의 정수가 같아 참입니다."
  }
}
---

좌석표를 int[][]로 만들었습니다. 첫 행은 [1, 0], 둘째 행은 [0, 1]입니다. 같은 내용을 가진 예상 좌석표와 실제 좌석표를 각각 새로 만들면 각 행도 따로 생성된 배열입니다.

두 표를 Arrays.equals로 비교하면 첫 행끼리 배열 객체의 기본 동등성 비교를 하므로 거짓입니다. 한 행만 꺼내 Arrays.equals(a[0], b[0])로 비교하면 int 배열용 메서드가 1과 0을 차례로 비교해 참을 돌려줍니다.

표 전체에는 Arrays.deepEquals(a, b)를 사용합니다. 첫 행의 숫자와 두 번째 행의 숫자까지 검사해 참이 됩니다. 순서도 비교 대상이므로 두 행의 위치를 바꾼 표는 같은 표로 취급하지 않습니다.
