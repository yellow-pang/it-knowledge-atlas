---
{
  "id": "cosine-similarity",
  "name": "코사인 유사도",
  "aliases": [
    "Cosine Similarity",
    "코사인유사도",
    "코사인 유사성"
  ],
  "tags": [
    "벡터 방향",
    "벡터 길이",
    "내적"
  ],
  "domains": [
    "ai"
  ],
  "definition": "코사인 유사도는 길이가 0이 아닌 두 벡터가 얼마나 같은 방향을 가리키는지 나타내는 수입니다.",
  "summary": "두 벡터를 화살표로 그리면 길이가 달라도 같은 방향일 때 유사도는 1입니다. 직각이면 0, 정반대 방향이면 −1입니다. 검색에서 이 수가 높아도 답이 맞는지는 따로 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "embedding"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "scikit-learn · cosine_similarity",
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html",
      "checked": "2026-12-12",
      "scope": "내적을 두 벡터의 길이의 곱으로 나누는 계산식"
    },
    {
      "title": "Elasticsearch · Dense vector field type",
      "url": "https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/dense-vector",
      "checked": "2026-12-12",
      "scope": "similarity의 cosine 항목에서 길이가 0인 벡터를 허용하지 않는 이유와 검색 점수로의 변환"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "질문 벡터는 [1, 0]이고 문서 A는 [3, 4], 문서 B는 [2, 0]입니다. 코사인 유사도를 각각 구하고, 길이가 더 짧은 B가 앞서는 이유를 말해 보세요.",
    "answer": "A의 길이는 5, B의 길이는 2, 질문의 길이는 1입니다. A는 3 ÷ 5 = 0.6이고 B는 2 ÷ 2 = 1입니다. 길이의 영향을 나누어 없애므로 질문과 방향이 같은 B가 앞섭니다."
  }
}
---

두 숫자로 된 벡터 [3, 4]를 오른쪽으로 3칸, 위로 4칸 가는 화살표로 생각해 봅시다. 길이는 각 숫자를 제곱해 더한 뒤 제곱근을 구합니다. 3 × 3 + 4 × 4 = 25이므로 길이는 5입니다.

질문은 [1, 0], 문서 A는 [3, 4]라고 합시다. 먼저 같은 자리끼리 곱해 더합니다. 1 × 3 + 0 × 4 = 3입니다. 이 값을 두 벡터의 내적이라고 부릅니다.

내적을 두 길이의 곱으로 나누면 코사인 유사도가 됩니다. 질문의 길이는 1이고 A의 길이는 5이므로 3 ÷ (1 × 5) = 0.6입니다.

문서 B가 [2, 0]이라면 내적은 2, 길이의 곱도 2이므로 유사도는 1입니다. A가 더 긴 화살표지만 질문과 방향이 똑같은 B의 점수가 더 높습니다. 이 숫자들은 계산용 예시입니다. 0.6을 정답일 확률 60%로 읽으면 안 됩니다.

[0, 0]은 방향이 없고 분모가 0이 되어 이 식으로 계산할 수 없습니다. 예를 들어 Elasticsearch는 코사인 유사도를 쓰는 벡터 필드에 길이가 0인 벡터를 허용하지 않습니다.
