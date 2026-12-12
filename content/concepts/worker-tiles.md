---
{
  "id": "worker-tiles",
  "name": "Web Worker로 지도 타일 준비하기",
  "aliases": [
    "Web Worker",
    "웹 워커",
    "타일 캐시",
    "IndexedDB"
  ],
  "tags": [
    "2026 기술 실습",
    "행성 지도 실습",
    "Star 실습",
    "스타 실습",
    "Pixel Biosphere",
    "monancho/pixel-biosphere"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "Web Worker는 브라우저의 주 실행 흐름과 별도로 계산을 수행하고 메시지로 결과를 전달하는 수단입니다.",
  "summary": "세밀한 지형을 계산하는 동안에도 사용자는 지도를 움직입니다. 계산을 작은 타일로 나누면 먼저 필요한 영역부터 화면에 반영할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "procedural-seed"
    },
    {
      "type": "related",
      "id": "cache-aside"
    },
    {
      "type": "related",
      "id": "image-lazy"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Pixel Biosphere · How it works",
      "url": "https://github.com/monancho/pixel-biosphere",
      "checked": "2026-12-12",
      "scope": "256×256 타일을 워커에서 계산하고 IndexedDB에 보관하는 구조"
    },
    {
      "title": "MDN · Using Web Workers",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers",
      "checked": "2026-12-12",
      "scope": "작업 스레드의 DOM 접근 제약과 메시지 전달"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "타일 3열 2행을 보다가 아래로 한 행만 이동했습니다. 새로 보이는 타일은 몇 장이며 이전 요청이 늦게 도착하면 무엇을 대조할까요?",
    "answer": "한 행에 세 장이므로 세 장이 새로 보입니다. 시드와 좌표, 확대 단계가 현재 필요한 타일과 맞는지 대조합니다."
  }
}
---

한 변이 256픽셀인 정사각형 타일로 지도를 나눕니다. 타일 경계에 맞춰 폭 768픽셀, 높이 512픽셀을 표시하면 가로 세 칸, 세로 두 칸으로 여섯 장이 필요합니다. 경계를 걸치면 더 필요할 수 있습니다.

Pixel Biosphere는 여러 워커에서 타일을 준비하고 브라우저의 IndexedDB에 보관합니다. Web Worker는 페이지의 DOM을 직접 고치지 못합니다. 계산한 결과를 메시지로 보내면 화면을 담당하는 쪽에서 사용할 수 있습니다.

사용자가 계산을 기다리는 동안 다른 위치로 이동할 수 있습니다. 연습 설계에서는 시드와 좌표, 확대 단계를 요청에 붙이고 응답이 돌아올 때도 현재 화면에 필요한 타일인지 확인합니다.

기존 여섯 장에서 오른쪽으로 정확히 한 칸 이동했다면 네 장은 여전히 보입니다. 저장한 결과를 재사용할 수 있다면 오른쪽 두 장만 새로 준비하면 됩니다.
