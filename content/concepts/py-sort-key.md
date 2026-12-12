---
{
  "id": "py-sort-key",
  "name": "정렬 기준을 만드는 키 함수",
  "aliases": [
    "Python sort key",
    "정렬 키 함수"
  ],
  "tags": [
    "Python",
    "안정 정렬"
  ],
  "domains": [
    "programming"
  ],
  "definition": "키 함수는 항목마다 정렬할 때 비교할 기준값을 계산하는 함수입니다.",
  "summary": "문자열을 길이순으로 정렬할 때 기준은 길이지만 결과에는 원래 문자열이 남습니다. 파이썬에서 기준값이 같은 항목은 서로의 입력 순서를 유지합니다.",
  "relations": [
    {
      "id": "py-list-growth",
      "type": "prerequisite"
    },
    {
      "id": "sorting",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Sorting Techniques",
      "url": "https://docs.python.org/3/howto/sorting.html",
      "checked": "2026-12-12",
      "scope": "sorted와 list.sort의 차이, key 적용 및 같은 키의 순서 보존"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[-4, 2, -2, 1]을 sorted에 넘겨 key=abs로 정렬하면 어떤 순서인가요? 부호를 없애서 저장한 것과 차이가 무엇인가요?",
    "answer": "[1, 2, -2, -4]입니다. 절댓값 2인 두 항목은 원래 순서를 지키고 각 값의 부호도 남습니다. 비교할 때만 절댓값을 썼습니다."
  }
}
---

독서 목록 ["바다", "봄", "숲길", "여름밤"]을 제목이 짧은 것부터 보여 주되 길이가 같으면 먼저 등록한 글을 앞에 둡니다.

sorted(titles, key=len)을 호출하면 len이 각 제목에서 2, 1, 2, 3을 계산합니다. 길이 1인 봄이 먼저 옵니다. 이어 길이 2인 바다와 숲길은 처음 순서가 그대로 남고 마지막에 여름밤이 옵니다.

정렬한 화면을 닫고 등록 순서로 돌아가려면 원본도 필요합니다. sorted는 새 리스트를 만듭니다. 반대로 titles.sort(key=len)은 기존 목록 자체를 바꾸고 None을 반환하므로 결과를 다시 titles에 대입하면 목록을 잃습니다.
