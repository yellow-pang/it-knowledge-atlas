---
{
  "id": "dbscan",
  "name": "DBSCAN과 밀도 기반 군집화",
  "aliases": [
    "Density-Based Spatial Clustering of Applications with Noise",
    "밀도 기반 클러스터링",
    "디비스캔"
  ],
  "tags": [
    "핵심점",
    "경계점",
    "잡음",
    "이웃 반경"
  ],
  "domains": [
    "ai"
  ],
  "definition": "DBSCAN은 정해 둔 거리 안에 점이 충분히 모인 곳을 찾고, 서로 가까운 핵심점을 연결해 집단을 만드는 방법입니다. 어느 집단에도 속하지 않는 점은 잡음으로 남깁니다.",
  "summary": "먼저 반경과 최소 점 수를 정합니다. 주변 점이 적어도 핵심점 곁에 있으면 경계점으로 포함되고, 핵심점에서 멀리 떨어진 점은 잡음으로 분류될 수 있습니다.",
  "relations": [
    {
      "type": "compare",
      "id": "k-means-clustering"
    },
    {
      "type": "related",
      "id": "statistical-outlier"
    },
    {
      "type": "related",
      "id": "graph"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "scikit-learn · Clustering",
      "url": "https://scikit-learn.org/stable/modules/clustering",
      "checked": "2026-12-12",
      "scope": "K-means의 중심 초기화와 거리·평균 갱신, DBSCAN의 밀도와 군집 경계 및 잡음 처리"
    },
    {
      "title": "scikit-learn · DBSCAN",
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.cluster.DBSCAN",
      "checked": "2026-12-12",
      "scope": "eps와 min_samples의 뜻, 같은 가중치일 때 자기 자신을 포함한 이웃 수와 잡음 레이블"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문제를 작성하고 원자료를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "직선 위에 점 0, 1, 2, 8이 있습니다. 거리는 두 수의 차이의 절댓값입니다. 반경 1.1 안에 자신을 포함해 최소 세 점이 있어야 핵심점입니다. 핵심점, 경계점, 잡음은 각각 무엇인가요?",
    "answer": "1의 이웃은 0, 1, 2라 핵심점입니다. 0과 2는 각각 두 점만 세지만 핵심점 1과 가까워 경계점입니다. 8은 자신만 있고 핵심점과도 떨어져 있어 잡음입니다."
  },
  "comparisonTable": {
    "caption": "점들을 묶기 전에 무엇을 정할까?",
    "columns": [
      "방법",
      "주요 입력",
      "멀리 떨어진 점"
    ],
    "rows": [
      [
        "K평균",
        "집단 수 K",
        "가까운 중심에 배정"
      ],
      [
        "DBSCAN",
        "이웃 반경과 최소 점 수",
        "핵심점과 멀면 잡음으로 남김"
      ]
    ]
  }
}
---

산책로 위에서 사람들이 멈춘 위치를 시작점으로부터의 거리로 기록했습니다. 0m, 2m, 4m, 6m, 20m에 점이 하나씩 있습니다. 서로 2.1m 이내면 이웃이라고 하고 자기 자신도 셉니다.

한 점 주변에 자신을 포함해 세 점 이상 있으면 핵심점이라고 정합니다. 2m 근처에는 0, 2, 4가 있고 4m 근처에는 2, 4, 6이 있어 두 곳이 핵심점입니다. 두 핵심점은 서로 이웃이므로 같은 집단을 이룹니다.

0m와 6m는 각자 이웃 수가 두 개뿐입니다. 그래도 핵심점과 가까워 집단의 가장자리에 놓인 경계점이 됩니다. 20m는 가까운 핵심점이 없어 잡음으로 남습니다.

반경을 1m로 줄이면 모든 점의 이웃이 자기 자신뿐이라 같은 자료에서 집단을 하나도 찾지 못합니다. 잡음이라는 판정은 설정한 거리와 밀도 기준에 따른 결과이므로 관측 오류라고 단정할 수 없습니다.
