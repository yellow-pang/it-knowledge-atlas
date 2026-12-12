---
{
  "id": "py-dict-get",
  "name": "사전 조회와 대체 값",
  "aliases": [
    "dict.get",
    "딕셔너리 기본값"
  ],
  "tags": [
    "Python",
    "키 존재 검사"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬 사전의 get은 지정한 키가 있으면 그 값을 돌려주고 없으면 미리 정한 대체 값을 돌려주는 메서드입니다.",
  "summary": "키가 없을 때의 표시와 실제로 저장할 수 있는 값을 나눠 생각해야 합니다. 조회할 때 지정한 대체 값은 사전에 새로 기록되지 않습니다.",
  "relations": [
    {
      "id": "dictionary",
      "type": "prerequisite"
    },
    {
      "id": "conditional-branch",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Types",
      "url": "https://docs.python.org/3/library/stdtypes.html",
      "checked": "2026-12-12",
      "scope": "사전의 get과 직접 조회에서 키 누락 처리, 기본값 반환"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "prefs = {\"음량\": 0, \"자막\": None}에서 각 키와 없는 키 \"밝기\"를 get으로 조회합니다. 대체 값은 모두 5입니다. 세 결과와 조회 후 키 개수는 얼마인가요?",
    "answer": "음량은 0, 자막은 None, 밝기는 5입니다. 대체 값은 없는 키에만 쓰이고 조회로 새 키를 만들지 않으므로 키는 두 개입니다."
  }
}
---

가게별 방문 횟수를 {"동부": 0, "서부": 3}으로 기록했습니다. 동부는 집계한 결과가 0이고 남부는 아직 자료를 받지 못했습니다.

counts.get("남부", 0)은 0을 돌려줍니다. 동부를 같은 방식으로 조회해도 0입니다. 보고서가 두 상황을 구별해야 한다면 방문 횟수에 쓰지 않는 None을 대체 값으로 선택할 수 있습니다.

만약 자료가 없는 항목을 실제로 None으로 저장하기도 한다면 get의 결과만으로는 구분하기 어렵습니다. 이때 "남부" in counts로 키의 존재를 확인합니다. 없는 키를 counts["남부"]로 바로 읽으면 KeyError가 발생합니다.
