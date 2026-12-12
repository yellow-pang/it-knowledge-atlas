---
{
  "id": "quality-attribute",
  "name": "소프트웨어 품질 속성",
  "aliases": [
    "Quality Attribute",
    "품질 특성",
    "제품 품질 모델",
    "ISO/IEC 25010"
  ],
  "tags": [
    "성능 효율성",
    "기능 적합성",
    "시간 반응성",
    "ISO 25010"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "소프트웨어 품질 속성은 제품이 사용자의 필요를 얼마나 잘 충족하는지 평가하기 위해 살펴보는 성질입니다.",
  "summary": "기록한 날짜가 맞는지와 결과를 얼마나 빨리 볼 수 있는지는 서로 다른 질문입니다. 품질 모델을 쓰면 한 기능에서 무엇을 따로 확인해야 할지 빠뜨리지 않고 논의하기 쉽습니다.",
  "relations": [
    {
      "type": "related",
      "id": "software-requirement"
    },
    {
      "type": "related",
      "id": "metrics"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "ISO · ISO/IEC 25010:2023 Product quality model",
      "url": "https://www.iso.org/standard/78176.html",
      "checked": "2026-12-12",
      "scope": "2023판 공개 개요의 제품 품질 특성 아홉 가지와 하위 특성 구조"
    },
    {
      "title": "ISO25000.com · ISO 25010",
      "url": "https://iso25000.com/index.php/en/iso-25000-standards/iso-25010",
      "checked": "2026-12-12",
      "scope": "Functional Suitability의 Functional correctness, Performance Efficiency의 Time behaviour. 세부 용어는 공개 해설과 대조"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "저장 후 복습 예정일이 12일로 보여야 합니다. 두 번의 시험에서 각각 0.2초 만에 13일, 3초 만에 12일이 표시됐습니다. 각 요청에서 결과가 1초 이내에 보여야 한다면 날짜의 정확성과 응답 시간은 각각 어떤 결과인가요?",
    "answer": "첫 시험은 날짜가 틀리고 응답 시간은 기준을 충족합니다. 두 번째는 날짜가 맞고 응답 시간은 기준을 넘습니다. 두 결과를 나눠 기록해야 기능의 정확성과 성능 중 어디를 고칠지 알 수 있습니다."
  }
}
---

복습 프로그램이 내일 볼 글을 계산합니다. 날짜를 정확히 계산해도 결과를 보기까지 한참 기다려야 한다면 학습자가 ‘쓰기 힘들다’고 느낄 수 있습니다. 반대로 즉시 결과가 나와도 날짜가 틀리면 일정 관리가 어렵습니다.

어떤 면을 평가할지 정리한 분류 체계가 품질 모델입니다. ISO/IEC 25010의 2023년판은 제품 품질을 아홉 가지 특성으로 나누고 각 특성을 다시 세부 항목으로 나눕니다.

이 사례에서 날짜가 규칙과 맞는지는 기능 적합성 중 기능 정확성에 해당합니다. 요청한 뒤 결과가 나올 때까지 얼마나 걸리는지는 성능 효율성 중 시간에 관한 항목에서 살펴봅니다.

특성의 이름만 정하면 합격을 판정할 숫자는 아직 없습니다. 팀이 ‘저장 버튼을 누른 뒤 1초 이내에 정확한 날짜를 표시한다’고 정하면 두 가지를 각각 확인할 수 있습니다. 1초는 이 사례의 목표입니다.
