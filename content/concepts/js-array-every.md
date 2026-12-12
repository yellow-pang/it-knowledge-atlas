---
{
  "id": "js-array-every",
  "name": "배열의 전체 조건과 빈 입력",
  "aliases": [
    "Array.prototype.every",
    "자바스크립트 전칭 검사"
  ],
  "tags": [
    "JavaScript",
    "배열 검증"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 배열의 every는 검사한 항목 중 조건에 어긋난 것이 하나도 없으면 참을 반환합니다.",
  "summary": "모든 항목의 통과와 검사 대상이 실제로 존재한다는 조건은 따로 확인할 수 있습니다.",
  "relations": [
    {
      "id": "js-array-some",
      "type": "compare"
    },
    {
      "id": "conditional-branch",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Array.every",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every",
      "checked": "2026-12-12",
      "scope": "반례에서의 조기 종료와 빈 배열의 참 및 빈 슬롯 생략"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "점수 목록 [80, 70, 60]에서 every(n => n > 70)은 어디까지 확인할까요?",
    "answer": "70은 70보다 크지 않으므로 두 번째 점수에서 거짓으로 결정됩니다. 60은 확인하지 않습니다."
  }
}
---

참가자 전원이 신청서를 제출해야 팀 등록을 허용합니다. 제출 상태가 [true, false, true]인 배열 forms에 every(done => done)을 적용하면 두 번째 참가자에서 거짓이 확정됩니다. 마지막 참가자는 검사하지 않습니다.

팀원을 한 명도 등록하지 않아 forms가 빈 배열이면 검사에 실패할 사람도 없습니다. 이때 결과는 참입니다. 한 명 이상이어야 한다면 forms.length > 0 조건과 전체 제출 조건을 함께 확인합니다.

길이만 정해 두고 값을 채우지 않은 배열도 주의해야 합니다. every는 할당한 적 없는 빈 칸을 건너뜁니다. 신청서를 받기 전이라면 각 자리에 false를 명시해 미제출 상태로 시작할 수 있습니다.
