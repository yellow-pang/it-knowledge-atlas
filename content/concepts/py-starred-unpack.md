---
{
  "id": "py-starred-unpack",
  "name": "나머지 항목을 받는 별표 대입",
  "aliases": [
    "Starred unpacking",
    "가변 길이 언패킹"
  ],
  "tags": [
    "Python",
    "별표 표현식"
  ],
  "domains": [
    "programming"
  ],
  "definition": "별표 대입은 여러 값 중 앞이나 뒤에서 정한 자리를 따로 받고 남은 값을 한 리스트에 모으는 방법입니다.",
  "summary": "길이가 다른 노선마다 출발지와 종착지를 나누고 그 사이 정류장은 한꺼번에 받을 수 있습니다. 중간이 비어 있어도 이 형태를 유지합니다.",
  "relations": [
    {
      "id": "py-unpack",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Simple statements",
      "url": "https://docs.python.org/3/reference/simple_stmts.html",
      "checked": "2026-12-12",
      "scope": "별표 대상 하나에 남은 항목을 리스트로 모으는 규칙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "head, *middle, tail = (9, 8, 7)을 실행하면 middle의 값과 자료형은 무엇인가요? 우변을 (9, 7)로 바꾸면요?",
    "answer": "처음에는 정수 8 하나를 담은 리스트 [8]입니다. 두 번째에는 빈 리스트입니다. 입력이 튜플이어도 별표로 모은 결과는 리스트입니다."
  }
}
---

파이썬에서 stops가 ["항구", "시장", "공원", "역"]입니다. start, *via, end = stops로 풀면 start는 항구, end는 역, via는 ["시장", "공원"]이 됩니다.

직행 노선 ["항구", "역"]에도 같은 문장을 적용해 봅니다. 양끝에서 필요한 값을 받고 나면 남은 정류장이 없으므로 via에는 빈 리스트가 들어갑니다. 정류장 하나만 있으면 양끝에 배정할 두 값이 없어 실패합니다.

별표 두 개를 같은 수준의 대입 대상에 붙이면 나머지를 어떻게 나눌지 결정할 수 없습니다. 어느 자리가 고정이고 어느 구간을 모을지 먼저 정한 뒤 한 곳에만 붙입니다.
