---
{
  "id": "html-label",
  "name": "레이블과 입력 요소의 연결",
  "aliases": [
    "Label"
  ],
  "tags": [
    "HTML 폼"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "레이블은 입력 요소가 받을 값의 의미를 알려 주고 그 설명과 조작 대상을 연결하는 이름표입니다.",
  "summary": "입력칸 가까이에 적힌 글이 프로그램에서도 그 입력칸의 이름인지는 별도로 확인해야 합니다. label의 for와 입력의 id가 맞물립니다.",
  "relations": [
    {
      "type": "related",
      "id": "html-button"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Labeling Controls | Web Accessibility Initiative (WAI) | W3C",
      "url": "https://www.w3.org/WAI/tutorials/forms/labels/",
      "checked": "2026-12-12",
      "scope": "for와 id의 연결"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "이메일 입력에 id=\"contact\", name=\"email\"이 있습니다. 레이블의 for와 전송되는 필드 이름은 각각 무엇인가요?",
    "answer": "for는 contact를 가리키고 폼 전송에는 email이 쓰입니다. 두 속성은 담당하는 일이 다릅니다."
  }
}
---

수강 신청서에 학생 연락처와 보호자 연락처가 있습니다. 두 입력 모두 전화번호 입력칸이라 이름을 잃으면 무엇을 써야 할지 모릅니다.

첫 입력에 id="student", 두 번째 입력에 id="guardian"을 줍니다. ‘보호자 연락처’라는 label에는 for="guardian"을 적습니다. 이 값을 form 제출에 쓸 name과 혼동하지 않아야 합니다.

전화번호 입력창의 글을 지운 뒤 레이블을 눌러 보세요. 올바른 입력으로 초점이 옮겨 가야 합니다. 예시 번호가 사라진 뒤에도 무엇을 입력할지 알 수 있습니다.
