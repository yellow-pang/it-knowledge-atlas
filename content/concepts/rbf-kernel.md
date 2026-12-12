---
{
  "id": "rbf-kernel",
  "name": "가우시안 RBF 커널",
  "aliases": [
    "Radial Basis Function Kernel",
    "RBF Kernel"
  ],
  "tags": [
    "커널",
    "유사도"
  ],
  "domains": [
    "ai"
  ],
  "definition": "RBF 커널은 두 점의 거리 제곱에 음의 계수를 곱한 뒤 지수함수를 적용해 가까운 점일수록 1에 가까운 값을 주는 유사도 함수입니다.",
  "summary": "서포트 벡터 분류기에 이 유사도를 쓰면 원래 좌표에서 휘어진 경계도 표현할 수 있습니다. 감마는 한 점의 영향이 거리에 따라 얼마나 빨리 줄어드는지 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "support-vector-classifier"
    },
    {
      "type": "compare",
      "id": "cosine-similarity"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/metrics.html",
      "title": "scikit-learn · Pairwise metrics and kernels",
      "scope": "RBF 유사도에서 제곱 거리와 gamma의 지수 계산",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html",
      "title": "scikit-learn · SVC",
      "scope": "SVC의 RBF 커널에 쓰이는 gamma 설정",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "모든 좌표를 두 배로 키웠습니다. RBF 유사도를 같게 유지하려면 양의 감마를 어떻게 바꿀까요?",
    "answer": "거리가 두 배면 제곱 거리는 네 배입니다. 감마를 원래의 4분의 1로 줄이면 지수함수에 넣는 값이 유지됩니다."
  }
}
---

두 센서 입력의 거리가 2라고 합시다. 거리의 제곱은 4입니다. 감마가 0.25이면 지수함수에 넣을 값은 -1이고 유사도는 약 0.368입니다.

같은 두 점에서 감마를 1로 높이면 지수함수에 -4를 넣어 유사도가 약 0.018로 떨어집니다. 감마가 클수록 멀리 있는 점의 영향이 빠르게 작아집니다. 거리가 0일 때는 두 경우 모두 1입니다.

훈련 사례의 아주 좁은 주변만 서로 비슷하다고 보면 개별 점마다 구불구불한 경계를 만들기 쉬워집니다. 반대로 너무 넓은 범위에서 비슷하다고 보면 국소적인 무리를 구분하기 어려울 수 있습니다.

한 입력 열의 단위만 바꿔도 제곱 거리가 달라집니다. 같은 전처리 아래 감마와 마진 위반 비용 C를 함께 비교해야 두 설정의 효과를 판단하기 쉽습니다.
