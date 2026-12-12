---
{
  "id": "java-string-equals",
  "name": "문자열 내용과 참조 비교",
  "aliases": [
    "String.equals",
    "자바 문자열 동등성"
  ],
  "tags": [
    "Java",
    "문자열 비교"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바 String의 equals는 다른 값이 같은 순서의 문자로 이뤄진 문자열인지 판정합니다.",
  "summary": "같은 글자를 갖고 있다는 사실과 메모리에서 같은 객체를 가리킨다는 사실을 구별합니다.",
  "relations": [
    {
      "id": "class-instance",
      "type": "prerequisite"
    },
    {
      "id": "conditional-branch",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.lang.String",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html",
      "checked": "2026-12-12",
      "scope": "String의 문자 순서 비교와 대소문자 비교 및 문자열 불변성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "a와 b가 같은 문자열을 가리킵니다. b에 \"새봄\"을 다시 대입하면 a의 내용도 바뀌나요?",
    "answer": "b가 가리키는 곳만 바뀝니다. 문자열은 생성 뒤 내용을 고칠 수 없어서 a로는 원래 문자열을 계속 읽습니다."
  }
}
---

출석부에서 반 이름 "봄"을 찾습니다. 실험을 위해 a와 b를 각각 new String("봄")으로 생성합니다. 둘을 ==로 비교하면 서로 다른 두 객체라서 거짓이고 a.equals(b)는 글자가 같아 참입니다.

문자열 리터럴만으로 시험하면 같은 객체가 재사용돼 ==로 비교해도 참이 나올 수 있습니다. 입력 파일에서 읽은 값이나 계산으로 만든 값이 언제나 같은 객체에 들어 있다고 가정할 수 없습니다.

equals는 대소문자까지 비교하므로 "A".equals("a")는 거짓입니다. 대소문자를 구별해야 하는 분반 코드인지, 구별하지 않는 별명인지 결정하고 필요한 경우에만 equalsIgnoreCase를 선택합니다.
