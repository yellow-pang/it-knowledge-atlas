---
{
  "id": "harmonic-mean",
  "name": "조화평균",
  "aliases": [
    "Harmonic Mean",
    "조화 평균"
  ],
  "tags": [
    "기술통계",
    "비율"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "양수의 조화평균은 각 값의 역수를 산술평균한 다음 다시 역수를 취한 대표값입니다.",
  "summary": "동일한 거리를 구간마다 다른 속도로 이동했다면 느린 구간에 시간이 더 오래 걸립니다. 속도를 거리당 시간으로 바꾸어 평균한 뒤 속도로 되돌리면 전체 평균 속도가 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "arithmetic-mean"
    },
    {
      "type": "compare",
      "id": "geometric-mean"
    },
    {
      "type": "related",
      "id": "weighted-average"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.python.org/3/library/statistics.html#statistics.harmonic_mean",
      "title": "Python statistics · harmonic_mean",
      "scope": "동일한 거리를 다른 속도로 이동한 사례의 조화평균",
      "checked": "2026-12-12"
    },
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.hmean.html",
      "title": "SciPy · hmean",
      "scope": "가중 조화평균의 역수 계산식",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 크기의 파일 두 개를 차례로 각각 초당 10MB와 30MB로 옮깁니다. 전환 비용이 없다면 전체 전송 속도는 얼마인가요?",
    "answer": "각 파일이 30MB라면 3초와 1초가 걸립니다. 60MB를 4초에 옮겨 초당 15MB입니다. 두 파일의 크기가 같으므로 두 속도의 조화평균과 같습니다."
  },
  "comparisonTable": {
    "caption": "구하려는 값과 유지할 양",
    "columns": [
      "질문",
      "보존할 관계",
      "평균"
    ],
    "rows": [
      [
        "묶음별 평균을 합치면",
        "관측 수와 총합",
        "가중평균"
      ],
      [
        "연속해서 적용할 배율은",
        "배율의 곱",
        "기하평균"
      ],
      [
        "같은 거리를 오간 평균 속도는",
        "총거리와 총시간",
        "조화평균"
      ]
    ]
  }
}
---

자전거로 갈 때와 올 때 각각 12km를 달립니다. 갈 때는 시속 12km라 1시간, 올 때는 시속 6km라 2시간이 걸립니다. 전체 거리는 24km, 전체 시간은 3시간이므로 평균 속도는 시속 8km입니다.

1km에 걸리는 시간은 각각 12분의 1시간과 6분의 1시간입니다. 달린 거리가 같으므로 두 시간을 똑같은 비중으로 평균하면 1km당 8분의 1시간입니다. 이 값을 뒤집어도 시속 8km가 됩니다.

속도 자체의 산술평균은 시속 9km입니다. 이 결과는 두 속도로 같은 시간씩 달렸을 때에 맞습니다.

거리가 다르면 구간마다 걸린 시간을 따로 더해 총거리를 나눕니다. 어떤 양이 동일하고 어떤 양을 더할 수 있는지 쓰면 평균을 고르기 쉽습니다.
