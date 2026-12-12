---
{
  "id": "data-partitioning",
  "name": "데이터 수평·수직 분할",
  "aliases": [
    "Data Partitioning",
    "Horizontal Partitioning",
    "Vertical Partitioning",
    "샤딩",
    "Sharding",
    "파티셔닝"
  ],
  "tags": [
    "분할 키",
    "행 분할",
    "열 분할",
    "핫스폿"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "데이터 분할은 큰 데이터 집합을 여러 부분으로 나누는 방법입니다. 수평 분할은 행을 나누고 수직 분할은 한 행의 열을 용도별로 나눕니다.",
  "summary": "학생 번호에 따라 다른 서버에 학생을 배치하면 수평 분할입니다. 모든 학생의 이름을 담은 표와 긴 자기소개를 담은 표를 따로 두면 수직 분할입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "primary-key"
    },
    {
      "type": "compare",
      "id": "data-replication"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Microsoft Azure Well-Architected · Data partitioning recommendations",
      "url": "https://learn.microsoft.com/en-us/azure/well-architected/design-guides/partition-data",
      "checked": "2026-12-12",
      "scope": "Horizontal partitioning과 Vertical partitioning의 분할 기준, 요청 분포와 여러 부분의 결합 비용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "회원 번호가 홀수인 행과 짝수인 행을 서로 다른 서버로 나눕니다. 각 서버에서는 다시 이름과 긴 소개 글을 서로 다른 표에 담고 양쪽에 회원 번호를 둡니다. 두 단계는 각각 어떤 분할이며, 회원 7번의 이름과 소개를 함께 보려면 어떻게 해야 할까요?",
    "answer": "행을 홀짝으로 나눈 첫 단계는 수평 분할, 열을 용도별로 나눈 다음 단계는 수직 분할입니다. 홀수 서버에서 회원 번호 7을 기준으로 두 표의 값을 찾아 합칩니다."
  },
  "comparisonTable": {
    "caption": "회원 데이터 구성에 따른 차이",
    "columns": [
      "구성",
      "나누거나 늘리는 것",
      "확인할 비용"
    ],
    "rows": [
      [
        "수평 분할",
        "회원별 행",
        "여러 서버의 전체 집계"
      ],
      [
        "수직 분할",
        "용도별 열",
        "전체 프로필을 위한 결합"
      ],
      [
        "복제",
        "같은 내용의 사본",
        "변경 전파와 확인"
      ]
    ]
  }
}
---

회원 표에는 회원 번호, 이름, 소개 글이 있습니다. 회원 수가 늘어 한 서버로 조회를 감당하기 어렵다면 회원 번호를 기준으로 행을 두 그룹에 배치할 수 있습니다.

1번부터 1000번은 A 서버, 1001번부터 2000번은 B 서버가 맡습니다. 두 서버의 표는 열 구성이 같고 담긴 회원이 다릅니다. 이렇게 행을 나누는 것이 수평 분할이며 여러 저장소로 나누는 경우 흔히 샤딩이라고 부릅니다.

행이 천 개씩이어도 최근 가입한 회원에게 요청이 집중되면 B 서버만 바빠질 수 있습니다. 데이터를 나눌 기준인 분할 키를 고를 때 저장량과 요청 분포를 함께 살펴야 합니다.

회원 목록 화면이 느린 이유가 긴 소개 글까지 함께 읽기 때문이라면 다른 방법도 있습니다. 회원 번호와 이름을 한 표에, 회원 번호와 소개 글을 다른 표에 둡니다. 이 수직 분할로 이름 목록만 읽을 때 소개 글을 건너뛸 수 있습니다. 전체 프로필이 필요하면 번호를 기준으로 두 표를 합칩니다.

분할된 A의 자료를 B가 모두 갖고 있는 것은 아닙니다. A가 사라져도 그 회원들을 조회할 수 있게 하려면 A의 데이터를 다른 곳에 복제하는 등의 대책이 따로 필요합니다.
