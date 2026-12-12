---
{
  "id": "typescript-no-emit",
  "name": "TypeScript 타입 검사",
  "aliases": [
    "tsc --noEmit",
    "타입스크립트",
    "정적 타입 검사",
    "타입 단언"
  ],
  "tags": [
    "타입 오류",
    "컴파일러",
    "실행 시 검증",
    "빌드"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "TypeScript의 타입 검사는 코드를 실행하기 전에 선언하거나 추론한 값의 종류와 실제 사용 방법이 맞는지 분석하는 과정입니다.",
  "summary": "숫자를 받아야 하는 함수에 문자열을 바로 넘기면 타입 검사에서 찾을 수 있습니다. 하지만 외부 응답을 숫자라고 개발자가 단언하면 실제 응답이 숫자인지 자동으로 검사되지는 않습니다.",
  "relations": [
    {
      "type": "related",
      "id": "eslint"
    },
    {
      "type": "related",
      "id": "unit-test"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "TypeScript · TSConfig noEmit",
      "url": "https://www.typescriptlang.org/tsconfig/noEmit.html",
      "checked": "2026-12-12",
      "scope": "noEmit으로 컴파일 결과물의 출력을 막고 타입 검사에 사용하는 방법"
    },
    {
      "title": "TypeScript · Everyday Types",
      "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
      "checked": "2026-12-12",
      "scope": "타입 단언이 실행 시 제거되며 값의 검증을 수행하지 않는 이유"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "외부 응답의 수량 값은 실제로 문자열 \"3\"입니다. unknown 타입으로 받은 이 값을 as number로 단언해 타입 검사를 통과했습니다. 실행할 때 값은 어떻게 되며 주문 수량으로 쓰기 전에 무엇을 확인해야 할까요?",
    "answer": "타입 단언만 했다면 값은 여전히 문자열입니다. 입력 규칙에 따라 거부하거나 명시적으로 변환한 뒤 숫자 여부와 양의 정수 같은 업무 조건을 확인합니다."
  }
}
---

장바구니에서 수량을 받는 함수의 매개변수를 number로 선언했습니다. 코드에서 이 함수에 숫자 3 대신 문자열 "3"을 직접 넘기면 타입 검사기가 두 형식이 다르다는 사실을 알려 줍니다.

프로젝트에 TypeScript와 검사할 파일을 지정한 설정이 있다면 tsc --noEmit으로 타입을 검사할 수 있습니다. 자바스크립트나 타입 선언 파일을 내보내지 않으므로 실제 실행 파일을 만드는 단계를 다른 도구에 맡길 수 있습니다.

외부에서 받은 값의 타입을 아직 모른다는 뜻으로 unknown을 사용한다고 합시다. 개발자가 이 값을 as number로 단언하면 컴파일러는 그 판단을 받아들일 수 있습니다. 실제 문자열을 숫자로 변환하거나 실행 중에 검사하는 코드는 생기지 않습니다.

수량을 받는 지점에서 값이 숫자인지 확인하고 업무 조건에 맞는 양의 정수인지도 검사합니다. 숫자 타입에 속하는 −1도 주문 수량으로는 부적절할 수 있기 때문입니다.
