---
{
  "id": "content-delivery-network",
  "name": "콘텐츠 전송 네트워크",
  "aliases": [
    "Content Delivery Network",
    "CDN",
    "콘텐츠 배포 네트워크"
  ],
  "tags": [
    "엣지 캐시",
    "원본 서버",
    "캐시 키",
    "CloudFront"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "콘텐츠 전송 네트워크(CDN)는 여러 지역에 둔 서버를 통해 콘텐츠를 전달하고, 다시 쓸 수 있는 응답을 사용자와 가까운 곳에 보관하는 시스템입니다.",
  "summary": "같은 표지 이미지를 여러 사람이 요청해도 가까운 서버에 유효한 사본이 있으면 원본까지 다시 가지 않아도 됩니다. 언어에 따라 표지가 달라지면 사본을 찾을 때도 언어를 구별해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "http-cache"
    },
    {
      "type": "related",
      "id": "round-trip-time"
    },
    {
      "type": "related",
      "id": "cloud-storage-types"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Amazon CloudFront · How CloudFront delivers content",
      "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html",
      "checked": "2026-12-12",
      "scope": "요청을 처리할 엣지 거점 선택과 캐시 부재 시의 전달 흐름, 지역 캐시"
    },
    {
      "title": "Amazon CloudFront · Understand the cache key",
      "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html",
      "checked": "2026-12-12",
      "scope": "캐시 적중 요건 및 쿼리 문자열의 캐시 키 포함 여부"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 CDN 거점에 /cover?lang=ko와 /cover?lang=en 요청이 차례로 도착합니다. 원본은 언어별로 다른 그림을 주고 첫 응답은 유효하게 보관됐습니다. 언어 값을 캐시 키에서 빼고 다른 조건이 모두 같다면 어떤 문제가 생길까요? 어떻게 구분해야 할까요?",
    "answer": "두 요청의 키가 같아 두 번째에도 한국어 표지가 나갈 수 있습니다. 언어 값을 원본에 전달하면서 캐시 키에도 포함하거나 언어별 경로를 나누어 두 그림을 서로 다른 사본으로 관리합니다."
  }
}
---

서울에 있는 원본 서버에 강의 표지 그림이 있습니다. 먼 지역의 수강생이 그림을 요청할 때마다 서울까지 왕복하면 작은 그림을 받아도 기다리는 시간이 길어질 수 있습니다.

Amazon CloudFront 같은 CDN은 요청을 처리하기 좋은 거점인 엣지로 안내합니다. 이때 가까움은 일반적으로 통신 지연을 기준으로 합니다. 지도에서 직선거리가 가장 짧은 곳과 다를 수 있습니다.

엣지는 사본을 찾는 식별자인 캐시 키를 만듭니다. 일치하는 유효한 사본이 있으면 바로 돌려줍니다. 없다면 구성에 따라 다른 지역 캐시를 거치거나 원본에서 받아 전달하고, 다시 써도 되는 내용을 저장합니다.

표지 주소 끝에 붙인 lang 값으로 원본이 언어별 그림을 고른다고 합시다. 엣지가 언어를 무시하고 경로만 보고 저장했다면 영어 표지를 요청한 사람에게 앞서 저장한 한국어 그림을 줄 수 있습니다.

반대로 그림이 항상 같은데도 매번 다른 요청 번호까지 캐시 키에 넣으면 같은 그림을 다시 쓰기 어렵습니다. 응답을 실제로 바꾸는 값이 무엇인지 확인해야 합니다.
