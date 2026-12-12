---
{
  "id": "information-hiding",
  "name": "정보 은닉",
  "aliases": [
    "Information Hiding",
    "정보은닉"
  ],
  "tags": [
    "모듈",
    "설계 결정",
    "인터페이스",
    "캡슐화"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "정보 은닉은 바뀔 수 있는 설계 결정을 한 부분 안에 두고 다른 부분에는 그 기능을 쓰는 데 필요한 약속만 드러내는 원칙입니다.",
  "summary": "화면에 복습 간격표의 칸 번호를 알려 주면 표의 순서가 바뀔 때 화면도 영향을 받습니다. 화면에서 평가와 학습일만 전달하고 다음 날짜를 돌려받도록 만들면 표를 바꾸기 쉬워집니다.",
  "relations": [
    {
      "type": "related",
      "id": "layered-architecture"
    },
    {
      "type": "related",
      "id": "software-architecture"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Microsoft Learn · Architectural principles",
      "url": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles",
      "checked": "2026-12-12",
      "scope": "Encapsulation의 외부 계약과 내부 상태, DRY에서 우연히 일치하는 값들을 묶을 때 생기는 결합"
    },
    {
      "title": "Ostermann 외 · Revisiting Information Hiding",
      "url": "https://www.cs.cmu.edu/~ckaestne/pdf/ecoop11.pdf#page=14",
      "checked": "2026-12-12",
      "scope": "변경 가능성이 큰 설계 결정을 인터페이스 뒤에 두는 Parnas의 지침과 적용 한계"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "화면이 간격표에서 세 번째 숫자를 읽어 ‘기억남’의 다음 날짜를 계산합니다. 표의 순서가 바뀌어도 화면을 고치지 않게 하려면 무엇을 감추고 어떤 약속을 공개할까요? 사용자가 날짜 대신 기간도 필요해지면 어떻게 할까요?",
    "answer": "칸 번호와 날짜 계산법을 계산 모듈에 두고, 평가와 학습일을 주면 다음 날짜를 돌려준다는 약속을 공개합니다. 기간까지 돌려받으려면 기존 약속만으로 충분한지 확인하고 필요하면 별도 기능을 추가합니다."
  }
}
---

복습 간격을 [1, 3, 7]일로 적어 두었습니다. ‘기억남’은 세 번째 칸을 씁니다. 오늘 화면과 학습 이력 화면에서 모두 세 번째 숫자를 읽어 날짜를 계산합니다.

새로운 평가를 맨 앞에 끼워 넣어 ‘기억남’이 네 번째로 옮겨가면 두 화면을 모두 찾아 바꿔야 합니다. 화면들이 간격을 저장하는 순서까지 알아야 했기 때문입니다.

이제 날짜 계산을 맡은 코드 묶음인 모듈을 만듭니다. 화면은 평가 이름과 학습일을 주고 다음 날짜를 받습니다. 이렇게 다른 부분이 기능을 사용하는 방법을 정한 약속을 인터페이스라고 합니다.

모듈 안에서 간격표를 평가 이름으로 찾는 딕셔너리로 바꿔도 약속을 지키면 화면은 같은 방식으로 사용합니다. 반면 다음 날짜를 여러 개 돌려주기로 바꾸면 화면에서도 그 변화에 맞출 일이 생깁니다. 무엇이 외부 약속인지 구분해야 변경의 범위를 가늠할 수 있습니다.
