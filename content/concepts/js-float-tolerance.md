---
{
  "id": "js-float-tolerance",
  "name": "부동소수점 비교와 허용 오차",
  "aliases": [
    "Number.EPSILON",
    "자바스크립트 근삿값 비교"
  ],
  "tags": [
    "JavaScript",
    "실수 계산"
  ],
  "domains": [
    "programming"
  ],
  "definition": "부동소수점 비교의 허용 오차는 두 수의 차이를 어느 범위까지 같은 것으로 취급할지 정한 한계입니다.",
  "summary": "숫자 표현에서 생기는 오차의 규모와 측정값이 가진 실제 정밀도를 함께 고려합니다.",
  "relations": [
    {
      "id": "js-strict-equality",
      "type": "prerequisite"
    },
    {
      "id": "js-number-conversion",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Number.EPSILON",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON",
      "checked": "2026-12-12",
      "scope": "1 근처의 표현 간격과 값의 크기 및 측정 정확도에 따른 허용 오차"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 값의 차이가 0.002이고 허용 오차가 0.001이라면 차이가 허용 오차 이하라는 조건을 만족하나요?",
    "answer": "차이가 한계의 두 배이므로 만족하지 않습니다. 이 판단은 정한 단위에서의 허용 오차를 기준으로 합니다."
  }
}
---

한 구간은 0.1km이고 다음 구간은 0.2km입니다. 자바스크립트에서 합을 구하면 0.30000000000000004가 됩니다. 십진수 0.1과 0.2를 유한한 이진 자릿수 안에 정확히 담지 못해 0.3과의 일치 검사가 실패합니다.

두 값의 차이에 절댓값을 취하면 약 5.55 × 10의 -17제곱입니다. 이 예에서는 1과 그다음으로 큰 표현 가능한 수 사이의 간격인 Number.EPSILON보다 작습니다.

하지만 수가 커질수록 이웃한 표현값의 간격도 달라집니다. 길이를 0.01km 단위로 기록하는 상황이라면 측정 기준도 봐야 합니다. 모든 크기와 업무에 하나의 상수를 적용하면 필요한 차이를 놓치거나 무의미한 차이를 오류로 볼 수 있습니다.
