---
{
  "id": "split-variable",
  "name": "변수 분리",
  "aliases": [
    "Split Variable"
  ],
  "tags": [
    "리팩터링"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "변수 분리는 이름 하나에 서로 다른 의미의 값을 차례로 넣던 코드를 역할별 변수로 나누는 기법입니다.",
  "summary": "대입 횟수만 세면 누적 계산까지 잘못 나눌 수 있습니다. 앞뒤에서 같은 개념을 계속 갱신하는지 다른 뜻으로 다시 쓰는지 살핍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "refactoring"
    },
    {
      "type": "related",
      "id": "extract-variable"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Split Variable",
      "url": "https://refactoring.com/catalog/splitVariable.html",
      "checked": "2026-12-12",
      "scope": "여러 역할을 하는 변수"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "물품 무게를 담던 변수에 운송 요금을 덮어씁니다. 이 사례는 합계를 반복해서 늘리는 경우와 어떻게 다른가요?",
    "answer": "질량과 금액은 의미와 단위가 다릅니다. 서로 다른 변수로 분리해야 뒤의 계산에서 어느 값을 썼는지 분명해집니다."
  }
}
---

직사각형의 가로는 3미터, 세로는 5미터입니다. 임시 변수 result에 둘레 16을 담아 출력한 다음 같은 변수에 넓이 15를 넣었습니다. 뒤에서 result를 보면 단위가 미터인지 제곱미터인지 알기 어렵습니다.

둘레와 넓이를 각각 다른 변수에 둡니다. 출력 위치가 바뀌어도 어떤 계산을 참조하는지 이름으로 확인할 수 있습니다. 둘 다 숫자여서 형식 검사만으로 잡기 어려운 혼동을 줄입니다.

반면 상품을 읽을 때마다 누적 합계를 갱신하는 변수는 매번 값이 바뀌어도 같은 역할입니다. 대입마다 이름을 새로 붙여야 하는 상황과 구분합니다.
