---
{
  "id": "image-lazy",
  "name": "화면 밖 그림의 지연 로딩",
  "aliases": [
    "Image loading"
  ],
  "tags": [
    "반응형 이미지"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "이미지 지연 로딩은 화면에서 먼 그림의 가져오기를 늦출 수 있도록 브라우저에 힌트를 주는 방법입니다.",
  "summary": "loading 속성의 lazy 값은 정확한 다운로드 시점을 지정하지 않습니다. 처음 보이는 그림과 아래쪽 그림을 구분하고 로딩 전의 자리도 확보합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-box"
    },
    {
      "type": "related",
      "id": "intersection-observer"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "HTMLImageElement: loading property - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/loading",
      "checked": "2026-12-12",
      "scope": "로딩 힌트와 크기 지정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "페이지의 load 이벤트가 발생했습니다. 한참 아래 있는 지연 로딩 이미지도 모두 준비됐다고 볼 수 있을까요?",
    "answer": "지연된 이미지가 아직 로드되지 않아도 페이지 load가 발생할 수 있습니다. 필요한 그림의 로드 상태를 별도로 확인합니다."
  }
}
---

여행기 첫 화면에는 대표 사진 한 장이 있고 글 아래에는 사진 60장이 있습니다. 방문자가 첫 문단만 읽을 수도 있으므로 아래쪽 사진을 처음부터 모두 요청하면 데이터를 낭비할 수 있습니다.

아래쪽 img에 loading="lazy"를 지정합니다. 브라우저는 화면에 가까워지기 전에도 적절한 시점에 미리 가져올 수 있습니다. 첫 화면의 핵심 사진까지 일괄 적용하면 오히려 사용자가 보는 시간이 늦어질 수 있습니다.

width와 height로 원래 비율을 알려 주면 파일이 오기 전에도 자리를 잡는 데 도움이 됩니다. 사진이 도착할 때마다 읽던 문단이 아래로 움직이는 문제도 줄어듭니다.
