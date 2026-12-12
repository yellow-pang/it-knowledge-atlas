---
{
  "id": "beam-search",
  "name": "빔 탐색",
  "aliases": [
    "Beam Search",
    "빔 서치"
  ],
  "tags": [
    "탐욕적 선택",
    "시퀀스 확률",
    "디코딩"
  ],
  "domains": [
    "ai"
  ],
  "definition": "빔 탐색은 문장을 한 토큰씩 늘려 가며 매 단계에서 점수가 높은 후보 문장을 일정 개수까지 남기는 탐색 방법입니다.",
  "summary": "첫 토큰의 확률이 가장 높아도 그다음에 올 말이 여러 갈래로 나뉘면 두 토큰을 이은 확률은 작아질 수 있습니다. 여러 출발점을 남겨 두면 뒤에서 더 유력해지는 조합도 비교할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "next-token-probability"
    },
    {
      "type": "compare",
      "id": "token-sampling"
    },
    {
      "type": "related",
      "id": "tree"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face Transformers · Generation strategies",
      "url": "https://huggingface.co/docs/transformers/en/generation_strategies",
      "checked": "2026-12-12",
      "scope": "Greedy search, Sampling, Beam search 절의 다음 토큰 선택과 후보 유지 방식"
    },
    {
      "title": "Hugging Face Transformers · Generation",
      "url": "https://huggingface.co/docs/transformers/en/main_classes/text_generation",
      "checked": "2026-12-12",
      "scope": "GenerationConfig의 top_k, top_p, num_beams, length_penalty 옵션"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 토큰을 생성합니다. 첫 후보 A와 B의 확률은 0.6과 0.4입니다. 둘째 후보 X와 Y의 조건부 확률은 A 뒤에서 0.55와 0.45, B 뒤에서 0.9와 0.1입니다. 매번 가장 큰 값만 고른 결과와 첫 단계에서 둘 다 남겨 전체 확률이 가장 높은 쌍을 고른 결과는 각각 뭔가요?",
    "answer": "매번 하나씩 고르면 AX입니다. 네 쌍의 확률은 AX 0.33, AY 0.27, BX 0.36, BY 0.04입니다. 두 출발점을 남겨 비교하면 BX가 가장 높습니다."
  }
}
---

요약 제목을 두 토큰으로 만든다고 합시다. 첫 후보는 A와 B뿐이고 확률은 각각 0.7과 0.3입니다. 한 갈래만 따라가면 B로 시작하는 제목을 이 순간부터 살펴볼 수 없습니다.

빔의 폭을 2로 두면 A와 B를 둘 다 남깁니다. 다음 토큰은 앞에 무엇이 왔는지에 따라 확률이 달라집니다. A 뒤의 가장 유력한 토큰은 X로 확률이 0.3이고, B 뒤에서 가장 유력한 Y의 확률은 0.9라고 합시다.

길이가 같은 두 토큰 조합의 확률은 첫 토큰의 확률에 다음 토큰의 조건부 확률을 곱해 구합니다. AX는 0.7×0.3으로 0.21, BY는 0.3×0.9로 0.27입니다. 첫 순위가 뒤집힙니다.

실제 문장은 더 길어서 매 단계마다 후보를 쳐냅니다. 폭이 2라면 중간에 3위로 밀린 조합이 나중에 가장 높아질 기회를 잃습니다. 길이가 다른 문장을 비교할 때는 길이에 따른 점수 조정도 살펴봐야 합니다.
