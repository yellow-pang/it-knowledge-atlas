---
{
  "id": "estimator-pipeline",
  "name": "전처리와 모델을 묶는 파이프라인",
  "aliases": [
    "Estimator Pipeline",
    "scikit-learn Pipeline"
  ],
  "tags": [
    "전처리",
    "모델 선택"
  ],
  "domains": [
    "ai"
  ],
  "definition": "모델 파이프라인은 입력을 차례로 변환하는 단계들과 마지막 예측기를 하나로 묶어 학습과 예측 때 일관된 순서로 실행하는 구조입니다.",
  "summary": "교차 검증을 할 때도 매회 훈련에 허용된 값만으로 대체 기준이나 표준화 계수를 구해야 합니다. 변환을 모델과 함께 묶으면 이 경계를 지키기 쉽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "k-fold-cross-validation"
    },
    {
      "type": "prerequisite",
      "id": "simple-imputation"
    },
    {
      "type": "related",
      "id": "data-leakage"
    },
    {
      "type": "related",
      "id": "feature-standardization"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html",
      "title": "scikit-learn · Pipeline",
      "scope": "Pipeline의 단계별 fit과 transform 수행 및 마지막 예측기 연결",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/cross_validation.html",
      "title": "scikit-learn · Cross-validation",
      "scope": "교차 검증에서 훈련 부분만으로 전처리를 학습하는 방식",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "운영 첫날 입력이 한 건뿐입니다. 모델에 넣기 전에 이 한 건으로 표준화 단계를 다시 학습하면 어떤 문제가 생길까요?",
    "answer": "새 한 건에 맞춘 기준으로 입력 의미가 달라집니다. 훈련할 때 저장한 단계들을 그대로 적용해야 모델이 학습한 좌표에서 새 값을 해석합니다."
  }
}
---

첫 검증 회차의 훈련 온도가 10도, 20도와 결측 한 건이고 검증 온도는 90도입니다. 평균 대체를 한다면 훈련에서 배울 값은 15도입니다. 분할 전에 전부 섞으면 평균은 40도가 됩니다.

결측 대체, 표준화, 분류기를 이어 붙이고 전체 파이프라인을 검증 도구에 넘깁니다. 각 회차의 훈련 입력으로 평균을 구하고 빈칸을 채운 결과로 표준화 기준을 정한 다음 분류기를 학습합니다.

평가 시에는 저장된 기준을 순서대로 적용합니다. 검증에서 90도가 나와도 훈련 평균을 바꾸지 않습니다. 이후 다른 훈련 묶음을 받으면 그때의 기준으로 다시 학습합니다.

파이프라인을 만들기 전에 이미 전체 정답을 보고 입력 열을 골랐다면 누수는 그대로 남습니다. 자료에서 규칙을 배우는 단계가 어디에 있는지 처음부터 확인합니다.
