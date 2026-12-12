---
{
  "id": "py-strip",
  "name": "문자열 양끝 정리",
  "aliases": [
    "str.strip",
    "공백 제거"
  ],
  "tags": [
    "Python",
    "문자열 정제"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬의 strip은 문자열 양끝에서 지정한 문자에 해당하는 부분을 연속으로 걷어 낸 결과를 돌려줍니다.",
  "summary": "공백을 지울 때는 인수를 비워 둡니다. 인수로 여러 글자를 전달하면 그중 어떤 글자든 양끝에서 제거될 수 있습니다.",
  "relations": [
    {
      "id": "py-slice",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Types",
      "url": "https://docs.python.org/3/library/stdtypes.html",
      "checked": "2026-12-12",
      "scope": "str.strip 인수의 문자 집합과 인수를 생략할 때의 공백 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "코드 \"0010200\"에서 strip(\"0\")을 호출하면 결과는 무엇인가요? 상품 번호에 적용하기 전에 왜 규칙을 확인해야 하나요?",
    "answer": "결과는 \"102\"입니다. 사이의 0은 남지만 양끝의 0은 모두 사라집니다. 끝자리 0에도 의미가 있는 번호라면 다른 상품과 구별하지 못할 수 있습니다."
  }
}
---

신청서에서 가져온 이름이 "  이 서준  "입니다. 양끝에 공백이 남아 있으면 "이 서준"과 비교했을 때 서로 다른 문자열로 판정됩니다.

name.strip()의 결과는 "이 서준"입니다. 바깥 공백은 사라져도 성과 이름 사이의 한 칸은 그대로입니다. 원래 문자열이 바뀌지 않으므로 정리한 결과를 비교에 사용합니다.

표식도 정리해 봅시다. "ABBA서울BA".strip("AB")는 "서울"입니다. 왼쪽의 A와 B를 순서와 상관없이 만나면서 지우다가 서에서 멈추고 오른쪽도 같은 기준으로 처리합니다. 정확히 앞의 AB 한 쌍만 지우려는 요구와 구별해야 합니다.
