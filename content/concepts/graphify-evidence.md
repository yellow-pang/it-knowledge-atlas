---
{
  "id": "graphify-evidence",
  "name": "Graphify 연결의 추출 근거와 추론",
  "aliases": [
    "Graphify",
    "EXTRACTED",
    "INFERRED"
  ],
  "tags": [
    "2026 기술 실습",
    "변경 영향 실습",
    "Star 실습",
    "스타 실습",
    "Graphify",
    "Graphify-Labs/graphify"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "코드 그래프의 연결 근거는 소스에 직접 적힌 사실과 분석기가 여러 단서로 추론한 결과를 구분하는 정보입니다.",
  "summary": "한 파일이 모듈을 가져온다는 사실과 특정 버튼을 누르면 그 모듈의 함수가 실행된다는 판단에는 다른 근거가 필요합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "related",
      "id": "json-canvas-edge"
    },
    {
      "type": "related",
      "id": "requirements-traceability"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Graphify · Edge provenance",
      "url": "https://github.com/Graphify-Labs/graphify",
      "checked": "2026-12-12",
      "scope": "소스에 명시된 연결의 EXTRACTED와 분석기가 해석한 연결의 INFERRED 표기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "달력 모듈을 가져오는 선언이 EXTRACTED로 표시되었습니다. 이것으로 답안 저장 때 달력이 갱신된다고 결론 내릴 수 있을까요?",
    "answer": "선언의 존재만 확인됩니다. 저장 동작이 사용하는 함수와 실행 조건을 찾아 실제 화면이나 테스트로 갱신 여부를 확인해야 합니다."
  }
}
---

학습 화면에서 달력 모듈을 가져오는 선언을 발견했습니다. 이 선언은 파일과 모듈 사이에 직접 적힌 근거입니다. 하지만 화면의 모든 버튼이 달력을 사용한다는 뜻은 아닙니다.

Graphify는 원본에 명시된 연결에 EXTRACTED, 분석 과정에서 해석한 연결에 INFERRED라는 표시를 붙입니다. 선을 따라갈 때는 먼저 선이 나타내는 관계와 표시를 읽습니다.

예를 들어 여러 구현 중 하나를 설정으로 고르면 분석기가 선택한 함수가 실제 운영 중에 쓰이는 함수와 다를 수 있습니다. 추론된 연결을 발견하면 해당 설정과 호출 지점을 함께 확인합니다.

직접 적힌 연결도 실행 횟수나 사용 빈도를 보장하지 않습니다. 자주 쓰이는 경로를 찾으려면 별도 실행 기록이 필요합니다.
