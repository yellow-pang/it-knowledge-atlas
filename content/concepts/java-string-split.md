---
{
  "id": "java-string-split",
  "name": "자바 문자열 분리와 끝의 빈 칸",
  "aliases": [
    "String.split",
    "자바 분리 한도"
  ],
  "tags": [
    "Java",
    "문자열 분리"
  ],
  "domains": [
    "programming"
  ],
  "definition": "String.split은 정규식에 맞는 구분 위치에서 문자열을 나누고 결과를 문자열 배열로 돌려줍니다.",
  "summary": "마지막 칸을 비워 둔 기록을 읽을 때는 두 번째 인수에 따라 배열 길이가 달라집니다.",
  "relations": [
    {
      "id": "java-string-equals",
      "type": "prerequisite"
    },
    {
      "id": "ordered-list",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.lang.String",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html",
      "checked": "2026-12-12",
      "scope": "정규식 구분자와 split의 limit에 따른 분리 횟수 및 끝 빈 요소"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "\"a,b,,\"에 구분자 쉼표를 주고 한도를 생략하면 몇 칸일까요? -1을 주면 몇 칸일까요?",
    "answer": "생략하면 끝의 빈 칸 두 개가 사라져 2개입니다. -1을 주면 모두 보존해 4개입니다."
  },
  "comparisonTable": {
    "caption": "끝이 쉼표인 기록 분리",
    "columns": [
      "입력",
      "한도",
      "마지막 결과"
    ],
    "rows": [
      [
        "하나,출석,",
        "생략",
        "출석"
      ],
      [
        "하나,출석,",
        "-1",
        "빈 문자열"
      ],
      [
        "하나,출석,",
        "2",
        "출석,"
      ]
    ]
  }
}
---

간단한 출결표에 이름, 오전 상태, 오후 상태를 쉼표로 구분해 "하나,출석,"으로 적었습니다. 각 칸의 값에는 쉼표가 없다고 합시다. line.split(",")은 마지막의 빈 문자열을 버려 두 항목만 만듭니다.

line.split(",", -1)은 뒤의 빈 문자열을 유지하므로 오후 상태를 빈칸으로 남긴 세 항목을 얻습니다. 같은 줄에서 한도를 2로 정하면 첫 쉼표에서만 나누어 두 번째 항목에 "출석,"이 들어갑니다.

구분자는 정규식으로 해석됩니다. 점을 기준으로 버전 번호를 나눌 때 "."은 대부분의 문자 한 개를 뜻하므로 문자 그대로의 점만 찾으려면 "[.]"처럼 패턴을 지정합니다.
