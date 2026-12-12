---
{
  "id": "form-custom-error",
  "name": "사용자 정의 입력 오류",
  "aliases": [
    "setCustomValidity"
  ],
  "tags": [
    "폼 검증"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "setCustomValidity는 입력 요소에 서비스가 정한 추가 오류 문구를 설정하는 메서드입니다.",
  "summary": "빈 문자열이 아닌 오류 문구가 남아 있는 동안 해당 요소는 유효하지 않습니다. 조건을 다시 검사해 문제가 풀리면 문구도 지웁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "form-validity"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "HTMLInputElement: setCustomValidity() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/setCustomValidity",
      "checked": "2026-12-12",
      "scope": "빈 문자열로 오류 해제"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "두 이메일이 같아졌는데 customError가 여전히 참입니다. 무엇을 확인할까요?",
    "answer": "양쪽 입력을 수정할 때마다 비교가 실행되는지, 같을 때 setCustomValidity에 빈 문자열을 전달하는지 확인합니다."
  }
}
---

신청서에는 시작일과 종료일이 있습니다. 각각 올바른 날짜여도 종료일이 시작일보다 빠르면 일정을 저장할 수 없습니다. 이 비교는 두 값을 함께 알아야 가능합니다.

두 날짜가 모두 유효하면 순서를 비교합니다. 순서가 잘못된 경우 종료일의 setCustomValidity에 ‘종료일은 시작일과 같거나 늦어야 합니다’를 전달합니다.

시작일만 앞당겨도 문제가 해결됩니다. 어느 한쪽을 고칠 때마다 다시 검사하고 해당 오류가 없으면 빈 문자열을 전달합니다. 화면의 경고 글만 숨기고 요소에 남은 오류를 지우지 않으면 제출이 계속 막힙니다.
