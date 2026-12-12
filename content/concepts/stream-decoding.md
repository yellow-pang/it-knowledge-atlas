---
{
  "id": "stream-decoding",
  "name": "스트림 조각과 문자 복원",
  "aliases": [
    "Stream Chunk",
    "StringDecoder",
    "스트리밍 디코딩"
  ],
  "tags": [
    "Star 실습",
    "스타 실습",
    "nodejs/node",
    "Node.js"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "스트림 디코더는 차례로 도착하는 바이트를 문자로 바꾸면서 조각 끝에 걸친 불완전한 문자를 다음 조각까지 보관합니다.",
  "summary": "파일을 나눠 읽는 경계가 글자가 끝나는 위치와 맞는다는 보장은 없습니다. 같은 문장을 여러 크기로 잘라 읽어도 원문이 나오는지 확인하면 글자가 깨지는 원인을 좁힐 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "utf-8"
    },
    {
      "type": "related",
      "id": "file-descriptor"
    },
    {
      "type": "compare",
      "id": "document-chunking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Node.js · String decoder",
      "url": "https://nodejs.org/api/string_decoder.html",
      "checked": "2026-12-12",
      "scope": "StringDecoder.write가 불완전한 문자를 보류하는 동작과 end의 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "UTF-8로 저장한 ‘A한’을 두 바이트씩 읽습니다. 같은 디코더의 첫 번째와 두 번째 write가 각각 어떤 문자열을 내놓을까요?",
    "answer": "첫 번째는 완성된 A만 내보내고 ‘한’의 첫 바이트는 보관합니다. 두 번째는 남은 두 바이트를 받아 ‘한’을 내보냅니다."
  }
}
---

학생 명단에서 ‘김A’를 읽습니다. UTF-8로 ‘김’은 세 바이트, 영문 A는 한 바이트입니다. 두 바이트씩 읽는다면 첫 조각에는 ‘김’의 앞부분만 들어 있습니다.

조각을 받을 때마다 완전한 문자열로 바꾸면 첫 조각 끝에서 글자를 완성할 수 없습니다. 잘못된 부분이 대체 문자로 바뀌면 나중에 두 문자열을 이어 붙여도 원래 글자를 되찾기 어렵습니다.

Node.js의 StringDecoder 하나를 만들고 같은 객체의 write에 두 조각을 순서대로 건넵니다. 첫 호출은 빈 문자열을 돌려주고 두 번째 호출에서 ‘김A’가 나옵니다. 파일 끝에서는 end가 돌려주는 내용까지 붙입니다.

파일 자체가 중간에서 잘려 바이트가 사라졌다면 기다려도 글자가 완성되지 않습니다. 조각을 나누는 방식과 원본 손실을 구별합니다.
