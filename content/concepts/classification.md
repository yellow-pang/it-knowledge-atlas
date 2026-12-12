---
{
  "id": "classification",
  "name": "분류 모델",
  "aliases": [
    "Classification",
    "분류 문제",
    "이진 분류",
    "다중 분류"
  ],
  "tags": [
    "클래스",
    "범주 예측",
    "지도 학습"
  ],
  "domains": [
    "ai"
  ],
  "definition": "분류 모델은 입력이 어떤 범주에 속하는지 예측하는 모델입니다.",
  "summary": "책 한 권에 ‘과학’, ‘문학’, ‘역사’ 중 하나를 붙이는 문제는 세 범주를 구별합니다. 범주에 숫자 번호를 붙여도 번호 사이의 거리가 책들의 차이를 나타내지는 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "features-and-labels"
    },
    {
      "type": "related",
      "id": "training-and-inference"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · What is Machine Learning?",
      "url": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml",
      "checked": "2026-12-12",
      "scope": "Supervised learning의 Classification과 Regression 비교"
    },
    {
      "title": "Google ML · Thresholds and the confusion matrix",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/thresholding",
      "checked": "2026-12-12",
      "scope": "점수를 양성 또는 음성 범주로 바꾸는 기준"
    },
    {
      "title": "scikit-learn · Multiclass and multioutput algorithms",
      "url": "https://scikit-learn.org/stable/modules/multiclass.html",
      "scope": "Multiclass classification과 Multilabel classification의 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "회원에게 복습 알림이 필요한지를 1과 0으로 기록합니다. 알림 필요 점수가 0.7 이상일 때만 알림을 보낸다면 0.65는 어느 쪽인가요? 번호와 점수가 숫자인데도 왜 분류 문제일까요?",
    "answer": "0.65는 0.7보다 작으므로 알림을 보내지 않는 쪽입니다. 최종 목표가 필요와 불필요라는 두 범주 중 하나를 고르는 일이므로 이진 분류입니다."
  }
}
---

도서 소개를 읽고 책을 놓을 서가를 정합니다. 서가가 과학, 문학, 역사 세 종류이고 책 한 권당 한 곳만 고른다면 세 범주 중 하나를 선택하는 다중 분류입니다. 각 범주를 클래스라고도 합니다.

운영을 쉽게 하려고 과학은 1, 문학은 2, 역사는 3으로 표시합니다. 과학과 역사를 평균한 값이 2라고 해서 그 책이 문학이 되지는 않습니다. 번호는 서가를 구별하는 이름입니다.

목표가 ‘오늘 이 책을 전시할까?’라면 전시와 미전시 두 가지 중 하나를 고르는 이진 분류입니다. 모델이 전시 점수를 주면 정한 기준과 비교해서 둘 중 하나를 선택할 수 있습니다.

한 책에 과학과 역사 태그를 동시에 붙여도 된다면 서가 하나를 고르던 규칙은 맞지 않습니다. 태그마다 붙일지 여부를 따로 판단하는 방식처럼 여러 답을 표현할 수 있어야 합니다.
