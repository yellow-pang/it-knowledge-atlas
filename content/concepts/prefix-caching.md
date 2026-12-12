---
{
  "id": "prefix-caching",
  "name": "공통 접두부 캐싱",
  "aliases": [
    "Prefix Caching",
    "Automatic Prefix Caching",
    "프롬프트 캐싱",
    "APC"
  ],
  "tags": [
    "vLLM",
    "입력 처리",
    "토큰 블록"
  ],
  "domains": [
    "ai"
  ],
  "definition": "공통 접두부 캐싱은 여러 요청이 처음부터 같은 토큰을 공유할 때 그 앞부분을 처리해 둔 결과를 다시 쓰는 방법입니다.",
  "summary": "긴 문서를 먼저 넣고 끝에 질문만 바꾸면 앞서 계산한 문서 부분을 재사용할 수 있습니다. 첫 질문의 답을 복사하는 방식과 달리 새 질문에 대한 답은 다시 생성합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "kv-cache"
    },
    {
      "type": "related",
      "id": "chat-template"
    },
    {
      "type": "related",
      "id": "inference-server"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "vLLM · Automatic Prefix Caching",
      "url": "https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/",
      "checked": "2026-12-12",
      "scope": "같은 문서에 여러 질문을 보내는 사례와 Limits에서 입력 처리와 출력 생성 구분"
    },
    {
      "title": "vLLM · Automatic Prefix Caching 설계",
      "url": "https://docs.vllm.ai/en/stable/design/prefix_caching/",
      "checked": "2026-12-12",
      "scope": "앞 블록의 해시와 현재 토큰을 이용한 블록 식별, 꽉 찬 블록만 저장하는 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "네 토큰을 한 블록으로 묶고, 앞에서부터 연속으로 일치한 블록 중 꽉 찬 것만 재사용하는 서버입니다. 같은 모델과 설정에서 캐시가 남아 있고 두 입력이 첫 11토큰까지 같다가 12번째에서 다릅니다. 몇 토큰까지 재사용할 수 있나요? 그 뒤 100토큰이 같으면 이 부분도 쓸 수 있을까요?",
    "answer": "네 토큰짜리 두 블록이 완전히 같아 첫 8토큰을 재사용합니다. 셋째 블록은 마지막 토큰이 다릅니다. 뒤의 100토큰은 앞 문맥이 달라져 같은 접두부로 재사용할 수 없습니다."
  }
}
---

첫 요청에는 규정집과 ‘대출 기간은 며칠인가요?’를 넣었습니다. 둘째 요청에서는 같은 규정집을 먼저 주고 ‘연장할 수 있나요?’라고 묻습니다. 두 요청에서 규정집을 읽는 계산이 반복됩니다.

vLLM의 자동 접두부 캐싱은 입력을 일정한 토큰 수의 블록으로 나눠 꽉 찬 블록의 계산 결과를 보관합니다. 같은 모델과 설정에서 캐시가 남아 있다면 앞에서부터 일치하는 블록을 이용할 수 있습니다.

블록 하나가 4토큰이고 두 요청의 첫 10토큰이 같다가 11번째가 달라진다고 합시다. 1~4번과 5~8번은 그대로 쓰지만 9~12번은 블록 전체가 같지 않습니다.

첫머리에 요청마다 바뀌는 날짜를 붙이면 그 뒤의 규정집 글자가 같아도 앞 문맥이 달라집니다. 블록을 구별할 때 앞 블록의 정보까지 사용하기 때문입니다.

이 방법으로 아끼는 것은 공통 입력을 읽는 시간입니다. 답을 아주 길게 쓰는 데 대부분의 시간을 보낸다면 첫 출력이 빨라져도 전체 소요 시간의 변화는 작을 수 있습니다.
