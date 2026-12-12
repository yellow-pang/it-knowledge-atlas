---
{
  "id": "js-nullish",
  "name": "널 병합 연산자",
  "aliases": [
    "Nullish coalescing",
    "JavaScript ??"
  ],
  "tags": [
    "JavaScript",
    "기본값"
  ],
  "domains": [
    "programming"
  ],
  "definition": "널 병합 연산자 ??는 왼쪽 값이 null이나 undefined인 경우에만 오른쪽 식을 평가해 그 결과를 선택합니다.",
  "summary": "거짓으로 평가되는 정상적인 설정값을 그대로 살리면서 누락된 설정만 보충합니다.",
  "relations": [
    {
      "id": "short-circuit-evaluation",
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
      "title": "MDN JavaScript · Operators.Nullish coalescing",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
      "checked": "2026-12-12",
      "scope": "널 병합의 평가 조건과 논리합의 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "설명 문구가 빈 문자열일 때 text ?? \"준비 중\"과 text || \"준비 중\" 중 어느 쪽이 빈칸을 보존하나요?",
    "answer": "앞 식은 빈 문자열을 그대로 둡니다. 뒤 식은 빈 문자열을 거짓으로 평가해 \"준비 중\"을 표시합니다."
  },
  "comparisonTable": {
    "caption": "두 연산자가 선택하는 값",
    "columns": [
      "왼쪽 값",
      "?? 5의 결과",
      "논리합으로 5를 지정한 결과"
    ],
    "rows": [
      [
        "undefined",
        "5",
        "5"
      ],
      [
        "0",
        "0",
        "5"
      ],
      [
        "false",
        "false",
        "5"
      ]
    ]
  }
}
---

화면이 저절로 넘어가는 시간을 5초로 정하고 자동 넘김을 끈 사람은 0초로 저장합니다. delay || 5는 delay가 0일 때도 5를 선택합니다. 꺼 두었던 기능이 다음 실행에서 다시 켜집니다.

delay ?? 5로 쓰면 저장한 0이 유지됩니다. 설정을 만든 적이 없어 delay가 undefined이거나 초기화해 null이 된 경우에만 5가 나옵니다.

오른쪽에는 함수 호출도 올 수 있습니다. delay ?? readDefault()에서 0이 이미 들어 있다면 기본 설정을 읽는 비용이 들지 않습니다. 다만 음수도 그대로 통과하므로 허용 범위는 다른 조건으로 확인해야 합니다.
