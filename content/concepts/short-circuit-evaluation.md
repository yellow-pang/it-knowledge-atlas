---
{
  "id": "short-circuit-evaluation",
  "name": "비교 연산과 단락 평가",
  "aliases": [
    "단락 평가",
    "단축 평가",
    "Short-circuit Evaluation"
  ],
  "tags": [
    "Python",
    "논리 연산",
    "조건식",
    "and",
    "or",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "단락 평가는 왼쪽 피연산자만으로 논리 연산의 결과가 결정되면 오른쪽 식을 실행하지 않는 방식입니다.",
  "summary": "두 조건을 모두 만족해야 하는 and는 첫 조건이 거짓일 때, 하나만 만족해도 되는 or는 첫 조건이 참일 때 멈춥니다. 검사 순서에 따라 계산 자체가 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "floor-division-modulo"
    },
    {
      "type": "related",
      "id": "decision-table-testing"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Types",
      "url": "https://docs.python.org/3/library/stdtypes.html",
      "checked": "2026-12-12",
      "scope": "참과 거짓의 판정, 비교 연산과 and 및 or의 단락 평가와 반환값"
    },
    {
      "title": "Python 3 · 6.7 Binary arithmetic operations",
      "url": "https://docs.python.org/3/reference/expressions.html",
      "checked": "2026-12-12",
      "scope": "정수의 바닥 나눗셈과 나머지의 부호 및 두 연산의 관계"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명·예시·회상 문답을 작성하고 공식 문서와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파이썬에서 n이 0이면 n == 0 or 12 % n == 0의 결과는 무엇인가요? 두 비교의 순서를 바꾸면 어떤 일이 생길까요?",
    "answer": "처음 식은 왼쪽 비교가 참이므로 True가 되고 나머지를 계산하지 않습니다. 순서를 바꾸면 첫 비교에서 12 % 0을 계산하려다 오류가 발생합니다."
  }
}
---

퀴즈 정답률이 80% 이상인지 확인합니다. correct는 맞힌 수, total은 시도한 수입니다. 아직 한 번도 풀지 않았다면 정답률을 구할 수 없으므로 먼저 시도 횟수를 살펴봅니다.

파이썬에서 total > 0 and correct / total >= 0.8을 계산해 봅시다. total이 0이면 왼쪽 비교가 거짓입니다. 두 비교가 모두 참일 수 없으므로 결과는 False이고 나눗셈을 건너뜁니다.

다섯 번 중 네 번 맞혔다면 왼쪽 비교가 참이므로 오른쪽도 계산합니다. 4를 5로 나눈 값이 0.8이라 두 번째 비교도 참이고 결과는 True입니다.

or는 왼쪽이 참일 때 멈춥니다. 파이썬의 and와 or는 마지막으로 평가한 피연산자의 값을 돌려줍니다. 비교식 대신 값을 그대로 넣으면 0 or 7의 결과가 정수 7인 것처럼 결과가 꼭 참이나 거짓으로 나오지는 않습니다.
