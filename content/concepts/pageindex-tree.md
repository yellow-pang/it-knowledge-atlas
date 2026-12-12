---
{
  "id": "pageindex-tree",
  "name": "PageIndex의 목차 기반 문서 탐색",
  "aliases": [
    "PageIndex",
    "트리 기반 검색",
    "vectorless RAG"
  ],
  "tags": [
    "2026 기술 실습",
    "지식 그래프 실습",
    "Star 실습",
    "스타 실습",
    "PageIndex",
    "VectifyAI/PageIndex"
  ],
  "domains": [
    "ai"
  ],
  "definition": "목차 기반 문서 탐색은 문서의 장과 절을 트리로 나타내고 질문에 맞는 가지를 좁혀 원문을 찾는 방법입니다.",
  "summary": "‘한도’라는 단어가 여러 장에 나온다면 먼저 어떤 장의 한도인지 판단합니다. 최종 답에는 그 절의 조건과 원문 위치를 함께 남깁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "tree"
    },
    {
      "type": "prerequisite",
      "id": "retrieval-augmented-generation"
    },
    {
      "type": "compare",
      "id": "semantic-search"
    },
    {
      "type": "related",
      "id": "document-chunking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PageIndex · Index and Retrieve",
      "url": "https://github.com/VectifyAI/PageIndex",
      "checked": "2026-12-12",
      "scope": "문서별 계층 색인을 만든 뒤 모델이 탐색하는 두 단계와 노드별 쪽 범위 예시"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "안내서의 ‘전체 용량’과 ‘업로드’ 두 장에 한도가 있습니다. 교육 계정의 파일 하나당 제한을 물으면 어느 장에서 무엇을 확인할까요?",
    "answer": "업로드 장의 제한 절을 먼저 열고, 파일 하나당 조건과 교육 계정의 예외를 해당 쪽에서 확인합니다. 전체 저장 용량을 답으로 쓰지 않습니다."
  }
}
---

가상의 서비스 안내서에서 ‘저장 공간’은 3~8쪽, ‘파일 전송’은 9~14쪽입니다. 두 장 모두 ‘한도’라는 절을 갖고 있습니다. 질문은 한 번에 올릴 수 있는 파일의 최대 크기입니다.

PageIndex는 문서별로 계층 구조를 만들고 모델이 그 구조를 탐색합니다. 이 사례에서는 ‘파일 전송’ 아래의 ‘한도’를 먼저 고르고 그 절의 범위를 펼쳐 봅니다.

10쪽에 일반 계정은 20MB, 11쪽에 교육 계정은 50MB라고 쓰여 있다면 계정 종류까지 확인해야 합니다. 제목을 찾는 일과 질문에 맞는 근거를 읽는 일은 별개입니다.

장 제목이 모호하거나 예외가 부록에만 있다면 첫 선택으로 놓칠 수 있습니다. 답에 근거가 되는 쪽과 확인하지 못한 조건을 남기고 다른 가지도 살펴보세요.
