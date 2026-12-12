---
{
  "id": "java-joining",
  "name": "스트림의 문자열 연결",
  "aliases": [
    "Collectors.joining",
    "자바 문자열 합치기"
  ],
  "tags": [
    "Java",
    "스트림 수집"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Collectors.joining은 스트림의 문자 시퀀스를 순서대로 이어 하나의 문자열을 만드는 수집 방법입니다.",
  "summary": "맨 앞과 맨 뒤에 붙일 문구를 항목 사이의 구분자와 구별해 지정할 수 있습니다.",
  "relations": [
    {
      "id": "java-stream-terminal",
      "type": "prerequisite"
    },
    {
      "id": "java-string-builder",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.stream.Collectors",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Collectors.html",
      "checked": "2026-12-12",
      "scope": "joining의 구분자와 접두사 및 접미사의 적용 위치"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "항목이 \"A\", \"B\", \"C\" 세 개이고 구분자가 \" / \"인 경우 구분자는 몇 번 들어갈까요?",
    "answer": "인접한 두 항목 사이에만 들어가므로 두 번입니다. 결과는 \"A / B / C\"입니다."
  }
}
---

선택한 태그 두 개를 "[개발, 시험]"으로 표시합니다. tags.stream().collect(Collectors.joining(", ", "[", "]"))에서 첫 인수는 쉼표와 공백이고 둘째와 셋째는 전체 결과의 양 끝을 감싸는 문자열입니다.

태그가 하나라면 두 단어 사이가 없어서 쉼표는 한 번도 들어가지 않습니다. 없으면 양쪽 괄호는 붙고 "[]"만 남습니다. 반복문에서 각 항목 뒤에 쉼표를 더한 다음 끝 글자를 지우는 방식에서 생길 수 있는 빈 목록 문제를 피할 수 있습니다.

입력 중간에 빈 문자열이 있다면 그 자리도 한 항목입니다. "개발", "", "시험"을 그대로 연결하면 "[개발, , 시험]"이 됩니다. 빈 태그를 표시하지 않으려면 연결하기 전에 먼저 걸러 냅니다.
