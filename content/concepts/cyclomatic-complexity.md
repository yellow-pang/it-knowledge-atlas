---
{
  "id": "cyclomatic-complexity",
  "name": "맥케이브 순환 복잡도",
  "aliases": [
    "Cyclomatic Complexity",
    "McCabe Complexity",
    "순환복잡도"
  ],
  "tags": [
    "제어 흐름 그래프",
    "독립 경로",
    "분기"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "순환 복잡도는 프로그램의 실행 흐름을 그래프로 나타내고 서로 독립인 경로의 수를 세어 분기 구조의 복잡성을 나타내는 지표입니다.",
  "summary": "하나로 연결되고 시작과 끝이 하나인 함수에서 간선 수에서 정점 수를 빼고 2를 더합니다. 조건을 지나며 만들어지는 모든 실행 조합의 수와는 다를 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "related",
      "id": "decision-table-testing"
    },
    {
      "type": "related",
      "id": "unit-test"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Sonar · Cyclomatic Complexity Guide",
      "url": "https://www.sonarsource.com/resources/library/cyclomatic-complexity/",
      "checked": "2026-12-12",
      "scope": "제어 흐름 그래프의 정점·간선·연결 요소에 따른 계산식과 예"
    },
    {
      "title": "SonarQube Server · Understanding measures and metrics",
      "url": "https://docs.sonarsource.com/sonarqube-server/2026.1/user-guide/code-metrics/metrics-definition",
      "checked": "2026-12-12",
      "scope": "Cyclomatic complexity의 함수별 기본값, 분기 증가량, 언어별 계산 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문제를 작성하고 원자료를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "입구와 출구가 하나인 함수의 제어 흐름 그래프가 한 덩어리로 연결되어 있습니다. 정점 9개, 간선 11개라면 순환 복잡도는 얼마인가요? 서로 독립적인 예·아니요 조건 세 개를 매번 모두 거친다면 가능한 응답 조합도 같은 수인가요?",
    "answer": "11−9＋2로 복잡도는 4입니다. 세 조건에서 예·아니요가 모두 자유롭게 조합되므로 응답 조합은 2×2×2로 8개입니다. 독립 경로의 수가 모든 조합의 수를 뜻하지는 않습니다."
  }
}
---

대출 안내 함수가 ‘반납일이 임박했는가?’를 확인해 알림을 붙입니다. 이어서 ‘예약자가 있는가?’를 보고 안내 한 줄을 더 붙입니다. 각 판단을 마치면 다시 공통 흐름에 합류합니다.

판단하는 지점과 알림을 붙이는 지점, 마지막 종료 지점을 정점으로 그립니다. 첫 판단에서 둘째 판단으로 바로 가거나 첫 알림을 거쳐 갑니다. 둘째 판단에서도 곧바로 끝내거나 두 번째 알림을 거쳐 끝냅니다. 정점은 다섯 개, 방향을 나타내는 화살표인 간선은 여섯 개입니다.

하나로 연결된 이 함수의 순환 복잡도는 6−5＋2로 3입니다. 두 알림을 모두 생략하는 경로에서 시작해 첫 알림만 붙이는 경로와 둘째 알림만 붙이는 경로를 추가하면 각각 새 간선을 거칩니다.

둘 다 붙이는 경우도 실행할 수 있지만 이미 본 간선의 조합입니다. 그렇다고 그 경우의 검증을 빼도 된다는 뜻은 아닙니다. 두 문장을 합쳤을 때만 줄바꿈이 깨지는 문제는 조합을 직접 확인해야 발견할 수 있습니다.
