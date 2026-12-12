---
{
  "id": "f1-score",
  "name": "정밀도와 재현율을 결합하는 F1 점수",
  "aliases": [
    "F1 Score",
    "F-measure"
  ],
  "tags": [
    "분류 평가",
    "정밀도"
  ],
  "domains": [
    "ai"
  ],
  "definition": "F1 점수는 양성으로 판정한 것 중 정답 비율인 정밀도와 실제 양성 중 찾아낸 비율인 재현율을 조화평균한 지표입니다.",
  "summary": "정밀도와 재현율 중 한쪽만 높을 때 낮은 쪽이 점수에 큰 영향을 줍니다. 양성을 어떤 범주로 정의하고 어떤 기준점으로 나눴는지 함께 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "precision-recall"
    },
    {
      "type": "prerequisite",
      "id": "harmonic-mean"
    },
    {
      "type": "related",
      "id": "classification-threshold"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html",
      "title": "scikit-learn · f1_score",
      "scope": "F1의 조화평균과 참양성 및 거짓양성 및 거짓음성에 의한 계산",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 모형의 정밀도와 재현율이 각각 0.9와 0.5, 0.5와 0.9입니다. F1이 같으면 두 모형을 같은 상황에 써도 될까요?",
    "answer": "조화평균은 두 수의 순서를 바꿔도 같습니다. 그러나 두 번째 모형은 실제 양성을 더 많이 찾으므로 누락 비용과 추가 처리 여력을 비교해 선택합니다."
  }
}
---

수리가 필요한 장비 열 대 중 여섯 대를 찾았습니다. 점검 대상으로 잘못 표시한 정상 장비도 두 대 있습니다. 점검 대상 여덟 대 중 여섯 대가 맞으므로 정밀도는 0.75이고 재현율은 0.6입니다.

맞힌 양성 여섯 건을 두 배 한 12에 잘못 잡은 두 건과 놓친 네 건을 더해 분모 18을 구합니다. 12를 18로 나눈 약 0.667이 두 비율의 조화평균인 F1입니다.

지금 결과에 정상으로 바르게 판정한 장비 천 대를 추가해도 이 F1은 바뀌지 않습니다. 판정에 쓴 기준을 바꾸면 잘못 잡는 건수와 놓치는 건수가 달라져 점수가 달라질 수 있습니다.

수리 누락과 불필요한 점검의 비용 차이가 크다면 F1만으로 기준을 정하기 어렵습니다. 정밀도와 재현율을 따로 보고 실제 허용 가능한 누락 건수를 확인합니다.
