---
{
  "id": "js-array-map",
  "name": "배열의 항목별 변환",
  "aliases": [
    "Array.prototype.map",
    "자바스크립트 배열 맵"
  ],
  "tags": [
    "JavaScript",
    "배열 변환"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 배열의 map은 각 항목을 함수에 건네고 돌아온 값을 같은 위치에 담은 새 배열을 만듭니다.",
  "summary": "입력과 출력이 한 자리씩 대응해야 하는 작업에 알맞습니다.",
  "relations": [
    {
      "id": "function-parameters-return",
      "type": "prerequisite"
    },
    {
      "id": "ordered-list",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Array.map",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
      "checked": "2026-12-12",
      "scope": "콜백의 반환값을 새 배열에 넣는 순서와 빈 슬롯의 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[\"컵\", \"공\"]에 map((name, i) => (i + 1) + name)을 적용하면 무엇이 나올까요?",
    "answer": "두 번째 매개변수가 0부터 세는 위치이므로 [\"1컵\", \"2공\"]이 됩니다."
  }
}
---

세 강의의 길이 [90, 120, 45]를 분 단위에서 시간 단위로 바꿉니다. minutes.map(n => n / 60)은 차례로 90, 120, 45를 n으로 넘기므로 새 배열은 [1.5, 2, 0.75]가 됩니다. 기존 배열에는 여전히 분 단위 값이 남습니다.

콜백에 중괄호를 붙여 n => { n / 60 }으로 고치면 내부에서 계산은 하지만 결과를 돌려주지 않습니다. 새 배열의 세 자리에 모두 undefined가 들어갑니다. 중괄호를 쓸 때는 return으로 결과를 내줍니다.

이처럼 반환값이 없어도 자리는 남습니다. 처음부터 값이 할당되지 않은 빈 칸이 있는 배열이라면 그 칸에서는 함수가 호출되지 않고 새 배열에서도 빈 칸이 유지됩니다.
