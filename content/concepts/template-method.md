---
{
  "id": "template-method",
  "name": "템플릿 메서드 패턴",
  "aliases": [
    "Template Method"
  ],
  "tags": [
    "행동 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "템플릿 메서드는 공통 절차의 순서를 상위 클래스에 두고 일부 단계의 구현을 하위 클래스가 제공하도록 합니다.",
  "summary": "모든 변형에서 지켜야 하는 단계와 바뀔 수 있는 단계를 구분합니다. 호출 순서는 공통 절차가 관리합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "factory-method"
    },
    {
      "type": "compare",
      "id": "strategy-pattern"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Template Method",
      "url": "https://refactoring.guru/design-patterns/template-method",
      "checked": "2026-12-12",
      "scope": "상위 절차와 하위 단계"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "두 문서 생성기가 항상 머리말, 본문, 꼬리말 순서로 출력하고 본문만 다릅니다. 어느 부분을 공통으로 둘까요?",
    "answer": "전체 순서와 동일한 머리말, 꼬리말 처리를 상위 절차에 둡니다. 본문을 만드는 단계만 하위 구현에 맡깁니다."
  }
}
---

학생 명부를 CSV와 JSON으로 받습니다. 두 형식 모두 파일을 해석하고 학번 중복을 검사한 뒤 유효한 명부만 저장합니다. 형식별 코드를 따로 두자 한쪽에서 중복 검사가 빠졌습니다.

가져오기 메서드가 읽기, 검사, 저장 순서를 정합니다. CSV와 JSON 하위 클래스는 파일을 해석해 같은 형태의 학생 목록을 돌려주는 단계를 각각 구현합니다.

공통 단계가 지나치게 많은 예외를 받아야 한다면 순서가 실제로 같은지 다시 확인합니다. 한 단계의 계산만 실행 중에 교체하고 싶다면 별도 전략을 전달하는 방식도 비교해 볼 수 있습니다.
