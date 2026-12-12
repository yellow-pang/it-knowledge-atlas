---
{
  "id": "mini-batch",
  "name": "미니배치와 에포크",
  "aliases": [
    "Mini-batch",
    "미니 배치",
    "Epoch",
    "배치 크기",
    "Batch Size"
  ],
  "tags": [
    "확률적 경사 하강법",
    "학습 단계",
    "반복 횟수"
  ],
  "domains": [
    "ai"
  ],
  "definition": "미니배치는 한 번의 계산에 함께 쓰는 훈련 예시 묶음이고, 에포크는 훈련 자료 전체를 한 번 훑는 단위입니다.",
  "summary": "훈련 글 열두 편을 네 편씩 나누고 한 묶음마다 한 번씩 가중치를 고치면 한 에포크에 세 번 고칩니다. 에포크 수가 같아도 묶음 크기에 따라 갱신 횟수는 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "gradient-descent"
    },
    {
      "type": "related",
      "id": "backpropagation"
    },
    {
      "type": "related",
      "id": "learning-rate"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Linear regression: Hyperparameters",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters",
      "checked": "2026-12-12",
      "scope": "Batch size, Epochs에서 미니배치별 갱신과 전체 자료 반복 횟수"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "훈련 예시 10개를 네 개씩 묶고 마지막에 남은 예시도 사용합니다. 한 묶음마다 한 번 갱신하며 세 에포크를 학습합니다. 묶음 크기와 총 갱신 횟수는 얼마인가요? 두 묶음씩 모아 한 번 갱신하면 같은 계산을 그대로 쓸 수 있나요?",
    "answer": "한 에포크의 묶음 크기는 4, 4, 2이므로 세 에포크에 3 × 3 = 9번 갱신합니다. 여러 묶음을 모아 갱신할 때는 묶음 수와 갱신 횟수가 달라지므로 남은 묶음을 처리하는 규칙도 필요합니다."
  }
}
---

글 12편으로 분류기를 훈련합니다. 한 편씩 처리한 뒤 매번 가중치를 바꿀 수도 있고, 열두 편의 기울기를 모두 모아서 한 번만 바꿀 수도 있습니다.

중간 크기인 네 편을 한 묶음으로 정해 봅시다. 먼저 네 편에서 구한 기울기를 평균해 가중치를 바꿉니다. 다음 네 편은 바뀐 가중치로 계산합니다. 이처럼 작은 묶음 단위로 처리하는 방식을 미니배치 학습이라고 합니다.

열두 편을 빠짐없이 한 번씩 사용하면 한 에포크입니다. 한 묶음마다 한 번 갱신했다면 세 번의 갱신이 일어납니다. 같은 방식으로 다섯 에포크를 학습하면 갱신은 총 열다섯 번입니다.

예시 수가 묶음 크기로 나누어떨어지지 않을 때는 마지막 묶음을 어떻게 처리하는지 확인하세요. 열 편에서 네 편씩 두 묶음을 만들고 남은 두 편까지 작은 묶음으로 쓰면 한 차례에 세 묶음이 됩니다.
