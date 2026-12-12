---
{
  "id": "py-generator-expression",
  "name": "제너레이터 식과 한 번의 순회",
  "aliases": [
    "Generator expression",
    "생성기 표현식"
  ],
  "tags": [
    "Python",
    "지연 평가"
  ],
  "domains": [
    "programming"
  ],
  "definition": "제너레이터 식은 순회할 때 필요한 결과를 하나씩 만드는 반복자를 짧은 식으로 표현하는 방법입니다.",
  "summary": "합계만 필요할 때 중간 결과 전체를 리스트에 모으지 않고 집계 함수에 하나씩 넘길 수 있습니다. 같은 결과를 여러 번 이용할 계획이라면 소진 시점도 살펴야 합니다.",
  "relations": [
    {
      "id": "py-yield",
      "type": "prerequisite"
    },
    {
      "id": "py-comprehension",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Classes",
      "url": "https://docs.python.org/3/tutorial/classes.html",
      "checked": "2026-12-12",
      "scope": "제너레이터 식의 점진적 값 생성과 집계 함수 활용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "g = (n * n for n in [2, 3, 4])에서 먼저 next(g)를 부르고 이어서 sum(g)를 실행했습니다. 각각 어떤 값인가요?",
    "answer": "첫 호출은 4를 내주고 그 값을 소비합니다. 합계에는 9와 16만 들어가므로 25입니다."
  }
}
---

물류 상자의 무게가 [2, 5, 3]이고 상자마다 완충재 1kg을 넣습니다. 포장 후 전체 무게를 구하려고 weights에서 한 값씩 읽어 1을 더합니다.

g = (w + 1 for w in weights)로 만든 식을 sum(g)에 넘기면 3, 6, 4가 차례로 만들어져 합이 13이 됩니다. 포장 후 무게 세 개를 담는 별도의 리스트를 만들 필요는 없습니다.

그런데 같은 g로 다시 합을 구하면 0입니다. 처음 계산하면서 이미 끝까지 읽었습니다. 다시 집계하려면 원래 자료에서 식을 새로 만들거나 계산해 둔 값을 재사용합니다. 원본인 weights가 차지하는 메모리까지 줄어드는 것은 아닙니다.
