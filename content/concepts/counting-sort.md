---
{
  "id": "counting-sort",
  "name": "계수 정렬",
  "aliases": [
    "Counting sort",
    "카운팅 정렬"
  ],
  "tags": [
    "알고리즘",
    "분포 정렬"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "계수 정렬은 제한된 범위의 정수 키마다 등장 횟수를 세고 그 정보를 사용해 항목의 출력 위치를 정합니다.",
  "summary": "항목 수와 가능한 키의 범위를 함께 봐야 필요한 시간과 메모리를 예측할 수 있습니다.",
  "relations": [
    {
      "id": "prefix-sum",
      "type": "prerequisite"
    },
    {
      "id": "comparison-sort-bound",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Open Data Structures · Sorting Algorithms",
      "url": "https://opendatastructures.org/ods-java/11_2_Counting_Sort_Radix_So.html",
      "checked": "2026-12-12",
      "scope": "작은 정수 키의 빈도와 누적 개수를 이용한 안정적 출력 위치 계산"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "키가 100부터 105까지만 나온다면 앞의 100개를 비워 두지 않고 몇 칸을 쓸 수 있을까요?",
    "answer": "각 키에서 100을 빼면 0부터 5까지의 위치가 됩니다. 여섯 칸이면 모두 셀 수 있습니다."
  }
}
---

만족도 0점부터 2점까지의 설문이 [2, 0, 2, 1] 순으로 들어왔습니다. 점수별 개수는 [1, 1, 2]이고 이를 누적하면 [1, 2, 4]입니다. 1점 이하가 두 명이므로 2점은 출력의 세 번째 자리부터 시작합니다.

응답자도 같이 옮기려면 뒤에서부터 읽으며 각 점수의 마지막 빈자리에 놓고 해당 누적 수를 하나 줄입니다. 나중에 들어온 2점은 네 번째, 처음 들어온 2점은 세 번째가 되어 같은 점수의 입력 순서가 보존됩니다.

항목 n개와 키 범위 k개에 드는 시간은 O(n+k)입니다. 항목이 몇 개 없더라도 가능한 번호가 수십억 개면 대부분 비어 있는 계수 배열을 준비하는 데 큰 비용이 듭니다.
