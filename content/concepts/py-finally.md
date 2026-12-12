---
{
  "id": "py-finally",
  "name": "종료 경로와 정리 작업",
  "aliases": [
    "Python finally",
    "예외 정리"
  ],
  "tags": [
    "Python",
    "자원 정리"
  ],
  "domains": [
    "programming"
  ],
  "definition": "finally는 try에서 시작한 작업이 정상적으로 끝나거나 예외로 중단될 때 공통으로 수행할 코드를 지정합니다.",
  "summary": "성공을 알리는 일과 성공 여부에 관계없이 정리할 일을 구분합니다. 정리 코드가 끝난 뒤에도 아직 처리하지 않은 예외는 호출자에게 이어질 수 있습니다.",
  "relations": [
    {
      "id": "py-except",
      "type": "prerequisite"
    },
    {
      "id": "py-raise",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Errors and Exceptions",
      "url": "https://docs.python.org/3/tutorial/errors.html",
      "checked": "2026-12-12",
      "scope": "finally 실행 순서와 처리되지 않은 예외의 재전파"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "try에서 결과를 바로 return하고 finally에 임시 기록을 닫는 문장이 있습니다. 호출자가 결과를 받기 전에 기록이 닫힐까요? 정리 자체는 정상적으로 끝납니다.",
    "answer": "그렇습니다. 반환할 결과가 정해져도 함수에서 나가기 전에 finally를 실행합니다. 정리를 마친 뒤 호출자가 결과를 받습니다."
  },
  "comparisonTable": {
    "caption": "정리가 성공한 경우의 제어 흐름",
    "columns": [
      "try의 결과",
      "실행되는 절"
    ],
    "rows": [
      [
        "성공",
        "else 뒤 finally"
      ],
      [
        "ValueError",
        "해당 except 뒤 finally"
      ],
      [
        "미처리 OSError",
        "finally 뒤 외부로 전달"
      ]
    ]
  }
}
---

파일 변환을 시작할 때 화면에 진행 표시를 켭니다. 변환이 끝나면 성공 여부와 상관없이 표시를 꺼야 합니다. 파일을 잘못 읽었다는 이유로 표시가 계속 남으면 사용자는 기다리게 됩니다.

try에서는 자료를 변환하고 except ValueError에서는 잘못된 값이 있다는 안내를 남깁니다. 성공한 경우에는 else에서 결과를 표시합니다. 진행 표시를 끄는 문장은 finally에 둡니다.

자료를 읽는 도중 OSError가 나서 위 except가 처리하지 못해도 finally는 실행됩니다. 정리 문장이 정상적으로 끝나면 그 예외는 밖으로 전달됩니다. 따라서 표시가 꺼졌다는 사실만으로 변환 성공을 판정할 수 없습니다.
