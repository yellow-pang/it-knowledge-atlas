---
{
  "id": "js-array-slice",
  "name": "배열 구간의 복사 경계",
  "aliases": [
    "Array.prototype.slice",
    "자바스크립트 배열 자르기"
  ],
  "tags": [
    "JavaScript",
    "배열 복사"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 배열의 slice는 시작 위치부터 끝 위치 직전까지의 항목을 새 배열에 복사합니다.",
  "summary": "연속한 두 구간의 경계를 같은 숫자로 지정하면 항목이 중복되거나 빠지지 않습니다.",
  "relations": [
    {
      "id": "js-object-spread",
      "type": "prerequisite"
    },
    {
      "id": "js-numeric-sort",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Array.slice",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice",
      "checked": "2026-12-12",
      "scope": "시작 포함과 끝 제외, 음수 위치 및 얕은 복사"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "항목이 네 개인 배열에서 slice(2, 2)와 slice(2, 20)은 각각 몇 항목을 줄까요?",
    "answer": "처음은 시작과 끝이 같으므로 0개입니다. 다음은 존재하는 2번과 3번까지 총 2개를 복사합니다."
  }
}
---

여섯 권의 책 ["가", "나", "다", "라", "마", "바"]를 세 권씩 두 화면에 표시합니다. 목록을 books라고 할 때 첫 화면은 books.slice(0, 3), 다음 화면은 books.slice(3, 6)으로 만듭니다.

첫 호출은 0, 1, 2번을 선택하고 두 번째 호출은 3번인 라부터 시작합니다. 마지막 두 권만 표시하려면 slice(-2)를 사용합니다. 끝에서 두 자리 앞으로 가서 마지막 항목까지 가져옵니다.

원본에는 여섯 권이 그대로 있습니다. 복사한 배열을 정렬해도 원래 순서는 바뀌지 않습니다. 다만 책을 객체로 담았다면 원본과 복사본의 항목은 같은 객체를 참조하므로 제목을 수정한 결과까지 분리되지는 않습니다.
