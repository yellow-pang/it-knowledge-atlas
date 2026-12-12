---
{
  "id": "unicode",
  "name": "유니코드와 코드 포인트",
  "aliases": [
    "Unicode",
    "Code Point",
    "코드포인트",
    "유니코드 정규화"
  ],
  "tags": [
    "한글",
    "NFC",
    "NFD",
    "문자 집합"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "유니코드는 여러 언어의 문자와 기호를 공통으로 다루기 위한 표준이며, 코드 포인트는 이 표준이 정한 번호 공간의 한 자리입니다.",
  "summary": "도서 검색창에 같은 ‘가’를 입력해도 한쪽은 완성된 음절 하나, 다른 쪽은 초성과 중성 두 개로 기록될 수 있습니다. 겉모습이 같아도 내부 번호를 그대로 비교하면 검색에서 놓칠 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "binary-number"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3.14 · Unicode HOWTO",
      "url": "https://docs.python.org/3.14/howto/unicode.html",
      "checked": "2026-12-12",
      "scope": "코드 포인트의 정수 표현과 문자열 비교 전 정규화"
    },
    {
      "title": "Unicode Standard Annex #15 · 정규화 형식",
      "url": "https://www.unicode.org/reports/tr15/",
      "checked": "2026-12-12",
      "scope": "한글 음절과 결합 자모의 정준 동등성, NFC 조합"
    },
    {
      "title": "IT Knowledge Atlas · 개념 검색",
      "url": "https://github.com/yellow-pang/it-knowledge-atlas/blob/e641325a20e0206c73bca1a04a10736e1ae32557/lib/concept-search.ts",
      "checked": "2026-12-12",
      "scope": "compact 함수의 NFC 변환 및 검색어와 대상 문자열 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "제목의 ‘가’는 U+AC00이고 검색어의 ‘가’는 U+1100과 U+1161입니다. 그대로 비교하면 왜 다르며 NFC를 양쪽에 적용하면 무엇이 같아질까요?",
    "answer": "하나는 코드 포인트 한 개, 다른 하나는 두 개여서 번호열이 다릅니다. NFC가 이 자모 쌍을 한 음절로 합치면 양쪽 모두 U+AC00이 됩니다."
  }
}
---

먼저 문자에 이름표처럼 붙은 번호를 읽어 봅시다. 유니코드에서 영문 대문자 A에는 U+0041, 한글 음절 가에는 U+AC00이 배정돼 있습니다. U+ 뒤에는 0부터 9와 A부터 F까지를 한 자리에 쓰는 십육진수로 번호를 적습니다.

‘가’를 기록하는 다른 방법도 있습니다. 한글을 조합하는 초성 기역 U+1100과 중성 아 U+1161을 순서대로 적으면 한 음절로 보일 수 있습니다. 이 경우 눈에는 한 글자여도 코드 포인트는 두 개입니다.

제목을 저장한 쪽에는 U+AC00이 있고 검색어에는 U+1100과 U+1161이 있다고 합시다. 번호를 앞에서부터 비교하면 첫 번호부터 다릅니다. 이처럼 같은 것으로 정의된 표현을 일정한 방식으로 맞추는 처리를 정규화라고 합니다.

이 앱은 제목과 검색어를 비교하기 전에 양쪽에 NFC 정규화를 적용합니다. 이 예에서는 결합할 수 있는 두 자모가 U+AC00으로 합쳐져 같은 제목을 찾습니다. 모양만 비슷한 모든 문자나 뜻이 같은 단어까지 맞춰 주는 기능은 아닙니다.
