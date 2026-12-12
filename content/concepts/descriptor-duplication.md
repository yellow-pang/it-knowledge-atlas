---
{
  "id": "descriptor-duplication",
  "name": "파일 디스크립터 복제",
  "aliases": [
    "dup",
    "dup2"
  ],
  "tags": [
    "공유 오프셋",
    "입출력 재지정"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "디스크립터 복제는 이미 열린 파일 설명을 가리키는 새 파일 번호를 만드는 동작입니다.",
  "summary": "리눅스의 dup으로 만든 두 번호는 현재 파일 위치를 함께 씁니다. 서로 다른 번호를 받았다고 해서 각각 처음부터 읽는 것은 아닙니다.",
  "relations": [
    {
      "id": "open-file-description",
      "type": "prerequisite"
    },
    {
      "id": "system-call",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · dup(2)",
      "url": "https://man7.org/linux/man-pages/man2/dup.2.html",
      "scope": "복제된 번호의 위치 공유와 dup2의 대상 번호 교체",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "영문자 WXYZ가 있는 파일을 처음 연 직후 번호를 복제합니다. 원래 번호로 하나, 새 번호로 하나 읽으면 무엇을 받나요? 두 번 따로 열었다면요?",
    "answer": "복제한 경우 W와 X를 이어서 받습니다. 새로 두 번 연 경우 각 위치가 처음이므로 W와 W를 받습니다."
  },
  "comparisonTable": {
    "caption": "두 번째 번호가 읽는 글자",
    "columns": [
      "준비",
      "첫 번호",
      "두 번째 번호"
    ],
    "rows": [
      [
        "독립적으로 열기",
        "W",
        "W"
      ],
      [
        "첫 번호 복제",
        "W",
        "X"
      ]
    ]
  }
}
---

녹화 파일의 첫 부분을 판독하는 작업이 3번으로 100바이트를 읽었습니다. 같은 파일을 처음부터 다시 확인하려고 dup으로 3번을 복제해 8번을 받았습니다.

8번이 가리키는 열린 파일 설명에는 이미 100바이트를 지나온 위치가 적혀 있습니다. 8번으로 20바이트를 더 읽으면 그다음에 3번으로 읽는 위치도 120바이트 뒤입니다.

복제한 쪽에서 처음으로 되감으면 원래 쪽도 영향을 받습니다. 독립된 순차 읽기가 목적이라면 별도로 열어야 합니다. 한편 dup2는 연결할 번호까지 지정할 수 있어 출력 장치를 특정 파일로 바꾸는 데 활용됩니다.
