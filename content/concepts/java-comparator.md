---
{
  "id": "java-comparator",
  "name": "자바 비교 기준의 연결",
  "aliases": [
    "Comparator.thenComparing",
    "자바 복합 정렬"
  ],
  "tags": [
    "Java",
    "정렬 기준"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Comparator는 두 객체의 순서를 정하는 규칙을 나타내며 첫 기준에서 동점일 때 사용할 기준을 이어 붙일 수 있습니다.",
  "summary": "앞선 기준의 방향만 바꾸는지 완성한 비교 전체를 뒤집는지에 따라 동점자 순서가 달라집니다.",
  "relations": [
    {
      "id": "sorting",
      "type": "prerequisite"
    },
    {
      "id": "function-parameters-return",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.Comparator",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Comparator.html",
      "checked": "2026-12-12",
      "scope": "키 추출 함수에 따른 비교와 thenComparing 및 reversed의 적용 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "문자열 길이가 짧은 순서로 놓고 동점이면 사전순으로 정합니다. \"cat\", \"at\", \"ant\"의 순서는 무엇인가요?",
    "answer": "길이 2인 \"at\"이 먼저입니다. 나머지는 길이가 3으로 같아 \"ant\", \"cat\" 순서로 이어집니다."
  }
}
---

독서 대회에서 점수가 높을수록 앞에 두고 점수가 같으면 접수 번호가 작은 사람을 앞에 둡니다. 참가자의 점수와 번호를 각각 정수로 읽는다고 합시다.

Comparator.comparingInt(Player::score)에 reversed()를 적용하면 점수 내림차순이 됩니다. 그 뒤 thenComparingInt(Player::number)를 붙이면 동점에서만 접수 번호를 오름차순으로 비교합니다. 90점인 4번과 2번은 2번이 먼저입니다.

두 기준을 오름차순으로 묶은 다음 맨 끝에 reversed()를 적용하면 비교 전체가 뒤집힙니다. 이 경우 같은 90점인 두 참가자 중 4번이 먼저입니다. 점수가 다른 사례만 시험하면 이 차이를 놓치기 쉽습니다.
