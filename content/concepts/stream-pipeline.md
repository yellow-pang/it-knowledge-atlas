---
{
  "id": "stream-pipeline",
  "name": "스트림 파이프라인의 완료와 실패",
  "aliases": [
    "stream.pipeline",
    "Node.js pipeline",
    "스트림 연결"
  ],
  "tags": [
    "Star 실습",
    "스타 실습",
    "nodejs/node",
    "Node.js"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "스트림 파이프라인은 데이터를 읽고 변환해 쓰는 여러 단계를 연결하고 전체 작업의 완료나 실패를 한곳에서 확인하는 방식입니다.",
  "summary": "입력 파일의 끝에 도달했어도 압축기나 출력 장치에 처리할 데이터가 남아 있을 수 있습니다. 결과 파일을 다른 사람이 써도 되는 시점은 출력 단계까지 확인해 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "stream-backpressure"
    },
    {
      "type": "related",
      "id": "transaction"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Node.js · Stream",
      "url": "https://nodejs.org/api/stream.html",
      "checked": "2026-12-12",
      "scope": "node:stream/promises의 pipeline 완료와 오류 전파, 참여 스트림 정리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "이미지 변환기가 세 번째 조각에서 오류를 냈습니다. 앞의 두 조각은 출력 파일에 기록됐습니다. pipeline 결과와 파일 공개 여부를 어떻게 처리해야 할까요?",
    "answer": "반환된 Promise가 거부되므로 완료로 표시하지 않습니다. 일부 파일은 남을 수 있어 공개 대상에서 제외하고 임시 결과를 별도로 정리합니다."
  }
}
---

밤마다 복습 이력을 읽고 압축해 보관하는 작업을 생각해 봅니다. 읽기 스트림이 원본을 공급하고 압축기가 데이터를 변환하며 쓰기 스트림이 압축 파일을 만듭니다.

원본을 다 읽었다는 알림이 먼저 올 수 있습니다. 이 순간 압축기가 마지막 묶음을 만들고 있다면 출력은 아직 완성되지 않았습니다. 여기서 다운로드 링크를 열면 일부만 받아 갈 수 있습니다.

Node.js의 node:stream/promises에서 가져온 pipeline에 세 단계를 순서대로 넘깁니다. pipeline은 비동기 작업의 결과를 나타내는 Promise를 반환합니다. 기본 설정에서는 이 Promise가 이행될 때 결과 파일을 공개합니다. 중간 변환에 오류가 나면 Promise가 거부되므로 성공 표시를 건너뜁니다.

이미 파일에 쓴 바이트가 자동으로 지워지지는 않습니다. 임시 이름으로 쓰고 성공한 결과만 공개하면 실패한 조각과 완성본을 구분하기 쉽습니다.
