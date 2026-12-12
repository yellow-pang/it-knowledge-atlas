---
{
  "id": "object-proxy",
  "name": "프록시 패턴",
  "aliases": [
    "Proxy Pattern"
  ],
  "tags": [
    "구조 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "프록시는 실제 객체와 같은 규약을 제공하면서 그 객체에 언제 어떻게 접근할지를 조절하는 대리 객체입니다.",
  "summary": "사용하는 쪽은 같은 방식으로 호출하지만 실제 자원을 만드는 시점이나 요청 전달 여부를 대리 객체가 결정할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "information-hiding"
    },
    {
      "type": "compare",
      "id": "object-decorator"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Proxy",
      "url": "https://refactoring.guru/design-patterns/proxy",
      "checked": "2026-12-12",
      "scope": "원래 객체에 대한 접근 제어"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "같은 규약으로 감싸는 두 설계에서 하나는 요청마다 장식을 추가하고 다른 하나는 첫 요청까지 생성을 미룹니다. 주목적을 구별해 보세요.",
    "answer": "앞쪽은 기능을 덧붙이는 데코레이터이고 뒤쪽은 실제 객체에 접근하는 시점을 조절하는 프록시입니다."
  },
  "comparisonTable": {
    "caption": "감싸는 이유 비교",
    "columns": [
      "패턴",
      "주된 목적"
    ],
    "rows": [
      [
        "어댑터",
        "호출 규약 변환"
      ],
      [
        "데코레이터",
        "기능 조합"
      ],
      [
        "프록시",
        "실제 객체 접근 조절"
      ]
    ]
  }
}
---

사진 편집 화면을 열면 고해상도 원본 200장에 대응하는 항목이 생깁니다. 사용자는 대개 두세 장만 확대합니다. 처음부터 모든 원본을 읽으면 첫 화면이 늦어지고 메모리도 많이 씁니다.

각 사진을 대신해 경로와 크기 정보만 가진 객체를 둡니다. 확대 요청을 처음 받으면 실제 원본을 불러와 동작을 맡기고 이후 같은 요청에는 이미 불러온 객체를 이용할 수 있습니다.

초기 비용을 늦춘 만큼 첫 확대에는 대기가 생깁니다. 원본이 이동하거나 교체되는 경우도 있으므로 불러오기 실패나 다시 읽을 시점을 정해야 같은 규약으로 믿고 사용할 수 있습니다.
