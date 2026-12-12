---
{
  "id": "object-builder",
  "name": "빌더 패턴",
  "aliases": [
    "Builder Pattern"
  ],
  "tags": [
    "생성 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "빌더는 복잡한 객체를 조립하는 단계를 분리해 필요한 부분을 선택하고 마지막에 결과를 얻도록 하는 패턴입니다.",
  "summary": "생성 과정에서만 필요한 중간 상태를 완성된 객체와 구별할 수 있습니다. 같은 순서로 다른 표현의 결과물을 만들 수도 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "information-hiding"
    },
    {
      "type": "compare",
      "id": "abstract-factory"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Builder",
      "url": "https://refactoring.guru/design-patterns/builder",
      "checked": "2026-12-12",
      "scope": "단계별 생성과 표현"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "반드시 시작일과 종료일을 모두 받은 뒤에만 일정을 만들려 합니다. 어느 시점에 두 날짜의 순서를 확정할까요?",
    "answer": "각 날짜를 받은 뒤 최종 생성 단계에서 두 값의 존재와 순서를 함께 검사하고 유효한 일정만 돌려줍니다."
  }
}
---

진도 보고서에 표지와 본문은 필수이고 부록과 도표는 선택입니다. 생성 함수에 빈 값과 참거짓을 길게 나열하니 호출하는 쪽에서 어떤 항목을 뺐는지 알기 어렵습니다.

빌더에 제목과 본문을 넣고 필요한 경우에만 도표를 넣습니다. 완성 단계에서 필수 항목과 조합을 검사한 뒤 보고서를 내놓습니다. 아직 본문이 없는 중간 결과를 배포 코드로 넘기지 않도록 경계를 세울 수 있습니다.

같은 작성 순서를 웹용 빌더와 인쇄용 빌더에 적용하면 서로 다른 결과를 얻을 수 있습니다. 간단한 두 값만 받는 객체라면 조립 절차를 따로 관리할 비용이 더 클 수 있습니다.
