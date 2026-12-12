---
{
  "id": "comparison-sort-bound",
  "name": "비교 정렬의 하한",
  "aliases": [
    "Comparison sorting lower bound",
    "정렬 결정 트리"
  ],
  "tags": [
    "알고리즘",
    "비교 정렬"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "비교 정렬의 하한은 항목 사이의 비교 결과로만 순서를 알아내는 정렬이 피할 수 없는 연산량의 한계입니다.",
  "summary": "서로 다른 n개를 정렬하는 결정적 비교 알고리즘은 최악의 경우 적어도 Ω(n log n)의 비교가 필요합니다.",
  "relations": [
    {
      "id": "sorting",
      "type": "prerequisite"
    },
    {
      "id": "time-complexity",
      "type": "prerequisite"
    },
    {
      "id": "merge-sort",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Open Data Structures · Comparison-Based Sorting",
      "url": "https://opendatastructures.org/ods-java/11_1_Comparison_Based_Sorti.html",
      "checked": "2026-12-12",
      "scope": "비교 결정 트리의 잎 수와 순열 수를 이용한 결정적 비교 정렬의 최악 하한"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서로 다른 네 항목을 모두 구별하는 데 네 번의 이진 비교만으로 충분할까요?",
    "answer": "입력 순서는 24가지인데 네 번으로는 최대 16가지만 구별합니다. 적어도 어떤 입력에는 다섯 번 이상의 비교가 필요합니다."
  }
}
---

정확한 무게를 읽을 수 없고 두 물건 중 더 무거운 것만 알려 주는 저울이 있습니다. 세 물건의 무게가 모두 다르면 가벼운 순서는 여섯 가지가 가능합니다. 한 번 비교할 때마다 답은 두 갈래로 나뉩니다.

비교를 두 번만 하면 구별할 수 있는 경우는 많아야 네 가지입니다. 여섯 순서에 각각 다른 답을 주려면 적어도 어떤 입력에서는 세 번째 비교가 필요합니다. 이 과정을 나무로 그리면 비교가 가지를 가르고 각 잎이 한 순서에 대응합니다.

n개에서는 구별할 순서가 n!개라서 트리 높이가 최소 log₂(n!)입니다. 여기서 최악의 경우에 대한 하한이 나옵니다. 값 자체를 배열 인덱스로 쓸 수 있다면 비교에만 의존한다는 가정이 달라집니다.
