---
{
  "id": "space-complexity",
  "name": "공간 복잡도",
  "aliases": [
    "Space Complexity",
    "공간복잡도",
    "보조 공간 복잡도",
    "Auxiliary Space"
  ],
  "tags": [
    "최대 메모리",
    "재귀 호출",
    "호출 스택"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "공간 복잡도는 입력 크기에 따라 알고리즘이 실행 중 한꺼번에 필요로 하는 메모리의 최대량이 어떻게 달라지는지 나타냅니다.",
  "summary": "같은 도서 목록을 이진 탐색해도 범위를 반복해서 고치는 방법과 더 작은 범위를 새로 호출하는 방법은 추가 메모리를 다르게 씁니다. 비교할 때는 원래 목록을 계산에 넣는지 먼저 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "time-complexity"
    },
    {
      "type": "prerequisite",
      "id": "stack"
    },
    {
      "type": "compare",
      "id": "time-complexity"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST 알고리즘·자료구조 사전 · Big-O notation",
      "url": "https://xlinux.nist.gov/dads/HTML/bigOnotation.html",
      "checked": "2026-12-12",
      "scope": "입력 크기에 따른 시간·메모리 사용량의 점근적 상한과 연산 기준"
    },
    {
      "title": "TheAlgorithms/Java · BinarySearch.java",
      "url": "https://github.com/TheAlgorithms/Java/blob/master/src/main/java/com/thealgorithms/searches/BinarySearch.java",
      "checked": "2026-12-12",
      "scope": "master의 search 메서드에서 가운데 선택, 비교 후 범위 축소와 재귀 호출 확인"
    },
    {
      "title": "Java 가상 머신 명세 SE 21 · 2.6 Frames",
      "url": "https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.6",
      "checked": "2026-12-12",
      "scope": "메서드 호출마다 생성되고 반환할 때 사라지는 프레임과 지역 변수"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "정렬된 도서 번호 1~7에서 7을 이진 탐색합니다. 원래 목록은 제외합니다. 반복문으로 범위를 바꾸면 어떤 공간을 재사용할까요? 호출마다 기록을 남기는 재귀 방식은 7을 찾는 순간 탐색 함수의 기록이 몇 개이고 왜 그럴까요?",
    "answer": "반복문은 시작·끝·가운데 위치를 담는 변수를 재사용합니다. 재귀 방식에서는 4와 6을 확인한 호출이 각각 답을 기다리는 중이므로 7을 확인하는 호출까지 세 개가 동시에 남습니다."
  }
}
---

도서 번호 1~7에서 7을 찾습니다. 원래 목록을 저장한 공간은 빼고, 검색하는 동안 추가로 쓰는 보조 공간만 셉니다. 위치 번호 하나는 변수 한 칸에 담을 수 있다고 가정합니다.

반복문을 쓰면 1~7에서 가운데 4를 보고 시작 위치를 바꿉니다. 5~7에서 6을 본 뒤에는 7만 남습니다. 매번 같은 변수에 시작과 끝, 가운데 위치를 덮어씁니다. 책이 늘어도 필요한 변수의 개수는 일정하므로 보조 공간은 O(1)입니다.

함수가 자기 자신을 다시 부르는 방식을 재귀라고 합니다. TheAlgorithms의 Java 예제에서 탐색 함수는 더 작은 구간을 같은 함수에 맡깁니다. 호출마다 변수와 돌아갈 곳을 담은 기록이 스택에 쌓인다고 봅시다.

7을 찾는 순간에는 1~7, 5~7, 7~7을 맡은 호출 세 개가 함께 남습니다. 결과를 돌려주면서 마지막 기록부터 사라집니다. 가장 깊이 들어갈 때 쌓이는 기록 수는 구간을 절반씩 줄이는 횟수에 따라 늘어 보조 공간은 최악의 경우 O(log n)입니다.

두 방법 모두 원래 목록까지 세면 도서 번호 n개를 담을 공간이 필요합니다. 따라서 반복문의 보조 공간이 일정해도 전체 공간은 O(n)입니다.
