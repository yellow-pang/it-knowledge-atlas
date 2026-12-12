---
{
  "id": "webgpu-static-dynamic",
  "name": "WebGPU의 지형과 실시간 효과 분리",
  "aliases": [
    "WebGPU",
    "WGSL",
    "shader",
    "셰이더"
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
  "definition": "WebGPU는 브라우저에서 GPU에 그래픽 처리와 계산을 맡기는 API로, 같은 장면에서 오래 유지할 자료와 매 순간 달라지는 효과를 나눠 처리할 수 있습니다.",
  "summary": "해가 서쪽으로 기울 때 산의 높이까지 다시 계산할 필요는 없습니다. 지형은 두고 햇빛의 방향에 따라 보이는 색을 바꿔 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "worker-tiles"
    },
    {
      "type": "related",
      "id": "performance-clock"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Pixel Biosphere · How it works",
      "url": "https://github.com/monancho/pixel-biosphere",
      "checked": "2026-12-12",
      "scope": "지형과 식생을 미리 계산하고 햇빛·물결·안개를 매 프레임 WGSL로 처리하는 역할 분담"
    },
    {
      "title": "MDN · WebGPU API",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API",
      "checked": "2026-12-12",
      "scope": "WebGPU의 그래픽 처리와 파이프라인·셰이더 역할"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "초당 30장을 그리는 화면에서 5초 동안 해의 방향만 바뀝니다. 몇 장을 그리며 무엇을 재사용할까요?",
    "answer": "150장을 그립니다. 지형과 강의 위치는 재사용하고 햇빛과 그림자를 새로 계산할 수 있습니다. 프레임 간격의 목표는 약 33.3밀리초입니다."
  }
}
---

한 장면을 초당 60번 그린다면 프레임 하나의 간격은 약 16.7밀리초입니다. 매번 강의 경계와 숲의 위치를 처음부터 구하면 같은 계산을 반복하게 됩니다.

Pixel Biosphere는 땅과 물이 있는 위치, 식생처럼 오래 유지되는 정보를 미리 준비합니다. 햇빛이나 물결, 안개처럼 변하는 효과에는 GPU에서 실행하는 작은 프로그램인 셰이더를 이용합니다. 이 프로젝트에서는 셰이더를 WGSL로 작성합니다.

같은 강의 모습을 10초간 본다고 합시다. 초당 60번이면 600장면입니다. 땅의 정보가 바뀌지 않았다면 같은 자료를 재사용하고 시간에 따라 달라지는 물결을 갱신할 수 있습니다.

16.7밀리초는 목표 간격입니다. 성능을 확인하려면 실제 기기에서 프레임이 표시된 간격을 측정하고 워커의 계산 시간과 GPU가 그리는 시간을 구분합니다.
