---
{
  "id": "eventual-consistency",
  "name": "최종 일관성",
  "aliases": [
    "Eventual Consistency",
    "결과적 일관성",
    "궁극적 일관성",
    "강한 일관성"
  ],
  "tags": [
    "복제본",
    "최신 읽기",
    "DynamoDB",
    "수렴"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "최종 일관성은 어떤 데이터에 새 변경이 더 없고 변경 전파가 계속될 때 시간이 지나면 그 데이터를 어디서 읽든 같은 최종값을 얻게 되는 성질입니다.",
  "summary": "별명을 고친 직후 다른 기기에서는 잠시 옛 별명이 보일 수 있습니다. 최종 일관성만으로는 몇 초 안에 새 별명이 보일지나 저장 직후 자신이 읽는 값까지 정해지지 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "data-replication"
    },
    {
      "type": "related",
      "id": "cache-aside"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Werner Vogels · Eventually Consistent – Revisited",
      "url": "https://www.allthingsdistributed.com/2008/12/eventually_consistent.html",
      "checked": "2026-12-12",
      "scope": "클라이언트 관점의 최종 일관성, 추가 변경이 없는 조건과 자신의 쓰기 결과 읽기 보장의 구별"
    },
    {
      "title": "Amazon DynamoDB · Read consistency",
      "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html",
      "checked": "2026-12-12",
      "scope": "테이블의 최종 일관성 읽기와 강한 일관성 읽기의 차이 및 지원 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 사용자가 별명을 ‘별’에서 ‘달’로 바꿔 저장 성공을 받았고 이후 변경은 없습니다. 최종 일관성만 보장하는 저장소에서 직후 ‘별’이 조회되면 저장 실패로 볼 수 있을까요? 변경 전파가 정상적으로 계속되면 나중에는 무엇을 보며, 1초 이내라고 말할 수 있을까요?",
    "answer": "저장 직후에는 이전 값도 보일 수 있어 실패로 단정할 수 없습니다. 이후 모든 조회가 ‘달’로 수렴하지만 1초라는 상한은 별도의 보장이 필요합니다."
  }
}
---

동아리 이름을 ‘토요일 독서’에서 ‘주말 독서’로 바꿨습니다. 편집 화면은 새 이름을 보여 주는데 다른 휴대폰에서 목록을 다시 열면 옛 이름이 보입니다. 두 화면이 같은 시점의 사본을 읽는지 살펴봅니다.

변경을 받은 저장소 A에는 새 이름이 있습니다. 목록 요청을 처리한 저장소 B에는 아직 변경 기록이 도착하지 않았습니다. 이때 B는 보유한 옛 이름을 돌려줄 수 있습니다.

더 이상 이름을 바꾸지 않고 전파가 계속되면 나중에는 어느 쪽에서 읽어도 ‘주말 독서’가 보여야 합니다. 잠시 다른 값을 허용하면서도 이렇게 값이 모이는 성질을 최종 일관성이라고 합니다.

‘최종’이라는 말에 1초나 1분 같은 구체적인 시간 제한이 들어 있지는 않습니다. 저장한 사람이 바로 다시 읽을 때만큼은 새 이름이 보여야 한다는 요구도 따로 확인해야 합니다.

예를 들어 Amazon DynamoDB 테이블은 기본적으로 최종 일관성으로 읽습니다. 성공한 변경을 곧바로 확인해야 한다면 해당 테이블의 한 항목을 강한 일관성으로 읽도록 요청할 수 있습니다. 같은 옵션을 모든 종류의 색인에서 쓸 수 있는 것은 아닙니다.
