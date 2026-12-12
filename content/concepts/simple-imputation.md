---
{
  "id": "simple-imputation",
  "name": "훈련 통계로 결측값 채우기",
  "aliases": [
    "Simple Imputation",
    "SimpleImputer"
  ],
  "tags": [
    "전처리",
    "결측치"
  ],
  "domains": [
    "ai"
  ],
  "definition": "단순 대체는 훈련 열에서 구한 평균이나 중앙값, 최빈값 또는 정해 둔 상수로 비어 있는 입력을 채우는 전처리입니다.",
  "summary": "모델이 완전한 수치 입력을 요구할 때 사용할 수 있습니다. 훈련 자료에서 정한 대체 기준을 보관해야 평가 대상의 정보가 모델 준비 과정으로 새지 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pandas-isna"
    },
    {
      "type": "prerequisite",
      "id": "dataset-split"
    },
    {
      "type": "compare",
      "id": "forward-fill-limit"
    },
    {
      "type": "related",
      "id": "data-leakage"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.impute.SimpleImputer.html",
      "title": "scikit-learn · SimpleImputer",
      "scope": "특성별 평균 및 중앙값 대체와 add_indicator에서 누락 표시 열을 만드는 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "설문에서 소득을 밝히지 않은 사람이 특정 구간에 몰립니다. 모든 미응답을 중앙값으로 채웠다면 소득 분포를 그대로 해석해도 될까요?",
    "answer": "중앙값 근처에 실제로 관측하지 않은 값이 쌓여 분포가 달라질 수 있습니다. 누락 비율과 대체 여부를 남기고 원자료의 분포도 따로 확인합니다."
  }
}
---

예상 배송일을 맞추는 모델에서 상자의 무게가 일부 빠졌습니다. 훈련에 쓸 측정 무게가 1kg, 2kg, 12kg이라면 중앙값은 2kg입니다. 중앙값 대체를 정하면 비어 있는 칸에 2kg을 넣습니다.

검증 세트에 유난히 무거운 물품이 들어와도 기존 기준으로 채웁니다. 훈련과 검증 무게를 섞어 중앙값을 다시 구하면 검증 자료가 입력 변환 규칙을 바꾸게 됩니다.

대체 뒤에는 실제로 2kg을 측정한 상자와 원래 비어 있던 상자가 같은 값으로 보입니다. 누락 자체가 특이한 포장 방식을 뜻할 수 있어 결측 여부를 따로 표시하는 열을 함께 시험할 수 있습니다.

scikit-learn의 SimpleImputer에서 add_indicator=True를 써도 훈련 시 결측이 없던 특성에는 새 표시 열이 자동으로 생기지 않습니다. 운영 중 처음 생긴 누락은 별도로 확인합니다.
