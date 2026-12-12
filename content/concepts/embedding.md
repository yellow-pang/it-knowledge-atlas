---
{
  "id": "embedding",
  "name": "임베딩",
  "aliases": [
    "Embedding",
    "벡터 임베딩",
    "단어 임베딩",
    "문장 임베딩"
  ],
  "tags": [
    "토큰 ID",
    "벡터",
    "차원",
    "PyTorch"
  ],
  "domains": [
    "ai"
  ],
  "definition": "임베딩은 토큰이나 문장 같은 대상의 특징을 모델이 계산에 쓸 수 있도록 여러 숫자의 묶음으로 표현한 것입니다.",
  "summary": "토큰 번호는 어떤 조각인지 구별할 때 씁니다. 모델은 그 번호로 표에서 숫자 묶음을 꺼내 계산합니다. 문장 전체를 하나의 묶음으로 표현하면 서로 다른 문장을 비교하는 데도 쓸 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "tokenization"
    },
    {
      "type": "related",
      "id": "ordered-list"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Keras 3 · Embedding layer",
      "url": "https://keras.io/api/layers/core_layers/embedding/",
      "checked": "2026-12-12",
      "scope": "Embedding의 입력 정수 범위, output_dim과 고정된 길이의 벡터 출력"
    },
    {
      "title": "Vaswani 등 · Attention Is All You Need",
      "url": "https://arxiv.org/pdf/1706.03762",
      "checked": "2026-12-12",
      "scope": "3.4절에서 학습한 임베딩을 사용해 토큰을 벡터로 바꾸는 과정"
    },
    {
      "title": "Sentence Transformers · Semantic Textual Similarity",
      "url": "https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html",
      "checked": "2026-12-12",
      "scope": "문장마다 임베딩을 만든 뒤 문장 쌍의 유사도를 비교하는 예"
    },
    {
      "title": "PyTorch · Embedding",
      "url": "https://github.com/pytorch/pytorch/blob/main/torch/nn/modules/sparse.py#L63-L75",
      "checked": "2026-12-12",
      "scope": "Embedding의 첫 예제에서 4번 행을 두 번 조회한 결과. 본문의 벡터 값은 직접 만든 예시"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "토큰 번호가 [17, 4, 17]입니다. 고정된 임베딩 표의 17번 행은 [2, 1], 4번 행은 [0, 3]입니다. 위치나 주변 말을 반영하기 전에 몇 차원 벡터가 몇 개 나오고, 첫째와 셋째가 같은 이유는 무엇인가요?",
    "answer": "각 행에 수가 두 개이므로 2차원 벡터가 입력 순서대로 [2, 1], [0, 3], [2, 1] 세 개 나옵니다. 첫째와 셋째는 같은 표에서 17번 행을 꺼냈습니다."
  }
}
---

‘도서관’의 토큰 번호가 17이고 ‘에’의 번호가 4라고 합시다. 번호는 어휘 목록에서 토큰을 구별하기 위해 붙입니다. 두 번호의 차이가 13이라는 사실로 두 표현의 뜻이 얼마나 비슷한지는 알 수 없습니다.

모델이 학습한 표에서 토큰 번호에 해당하는 행을 꺼내 봅시다. 예를 들어 17번 행은 [2, 1], 4번 행은 [0, 3]입니다. 이처럼 순서를 정해 나열한 숫자 묶음을 벡터라고 합니다. 한 벡터에 숫자가 두 개씩 있으므로 이 표의 임베딩은 2차원입니다.

[17, 4, 17]을 넣으면 [2, 1], [0, 3], [2, 1]이 차례로 나옵니다. 아직 문장 속 위치나 주변 말을 반영하지 않은 단계여서 같은 번호는 같은 값으로 바뀝니다. 이후 주변 말과 함께 계산하면 두 위치의 결과는 달라질 수 있습니다.

PyTorch의 Embedding 예제에서도 입력에 4번이 두 번 나옵니다. 출력에서 두 위치를 찾아보세요. 한 번의 조회에서 같은 표의 같은 행을 읽으므로 벡터가 같습니다. 표를 새로 만들면 값 자체는 달라질 수 있습니다.

무엇을 한 벡터로 나타낼지는 용도에 따라 달라집니다. 문장 검색에서는 ‘다시 보내도 될까’ 같은 질문 전체를 하나의 벡터로 만들 수 있습니다. 질문과 문서를 서로 비교할 수 있도록 학습한 모델을 쓰면 벡터의 유사도를 검색 단서로 삼을 수 있습니다.
