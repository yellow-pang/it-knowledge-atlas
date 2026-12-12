---
{
  "id": "precision-recall",
  "name": "분류의 정밀도와 재현율",
  "aliases": [
    "Precision and Recall",
    "정밀도",
    "재현율",
    "민감도"
  ],
  "tags": [
    "참 양성",
    "거짓 양성",
    "양성 예측도"
  ],
  "domains": [
    "ai"
  ],
  "definition": "정밀도는 양성으로 예측한 것 중 실제 양성의 비율이고, 재현율은 실제 양성 중 모델이 찾아낸 비율입니다.",
  "summary": "추천한 글을 펼쳤을 때 필요한 글이 얼마나 많은지는 정밀도로 봅니다. 복습이 필요한 글 가운데 빠진 것이 얼마나 되는지 보려면 재현율을 살핍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "confusion-matrix"
    },
    {
      "type": "related",
      "id": "search-evaluation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Classification: Accuracy, recall, precision, and related metrics",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
      "checked": "2026-12-12",
      "scope": "Precision과 Recall의 계산식, 판단 비용에 따른 선택과 분모가 0인 경우"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "복습이 필요한 글은 모두 여덟 편입니다. 모델이 열 편을 추천했고 그중 여섯 편만 실제로 필요했습니다. 복습 필요를 양성으로 놓고 정밀도와 재현율을 구하세요. 잘못 추천한 수와 놓친 수도 구하세요.",
    "answer": "정밀도는 6/10 = 60%, 재현율은 6/8 = 75%입니다. 잘못 추천한 글은 10 − 6 = 4편, 놓친 글은 8 − 6 = 2편입니다."
  }
}
---

종이에 두 목록을 적어 봅시다. 왼쪽에는 모델이 복습하라고 추천한 글 열 편, 오른쪽에는 확인 문제를 풀어 본 결과 실제로 복습이 필요했던 글 여덟 편을 적습니다. 양쪽에 다 적힌 글은 여섯 편입니다.

추천 목록을 기준으로 보면 열 편 중 여섯 편이 적절했습니다. 정밀도는 6/10입니다. 나머지 네 편은 거짓 양성이므로 이 수가 늘어나면 같은 여섯 편을 찾더라도 정밀도가 낮아집니다.

실제 필요 목록을 기준으로 보면 여덟 편 중 여섯 편을 찾았습니다. 재현율은 6/8입니다. 목록에 남은 두 편이 거짓 음성입니다. 두 지표는 맞게 찾은 글을 분자로 공유하지만 나누는 수가 다릅니다.

한 편도 추천하지 않으면 어떨까요? 실제 필요한 여덟 편을 전부 놓쳤으므로 재현율은 0입니다. 정밀도는 0을 0으로 나누게 되어 정의할 수 없습니다. 평가 도구가 이런 결과를 어떻게 표시하는지 확인해야 합니다.
