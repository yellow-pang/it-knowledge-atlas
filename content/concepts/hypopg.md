---
{
  "id": "hypopg",
  "name": "HypoPG 가상 인덱스",
  "aliases": [
    "가상 인덱스",
    "Hypothetical Index",
    "하이포피지"
  ],
  "tags": [
    "인덱스 설계",
    "예상 실행 비용",
    "세션"
  ],
  "domains": [
    "database"
  ],
  "definition": "HypoPG는 PostgreSQL에서 실제 인덱스 데이터를 만들기 전에 인덱스가 있다고 가정한 조회 계획을 살펴보는 확장 도구입니다.",
  "summary": "실제로 만들 후보를 좁히는 데 쓸 수 있습니다. 예상 비용의 변화만으로 조회 시간이나 쓰기 부담이 얼마나 달라지는지는 알 수 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "query-plan"
    },
    {
      "type": "related",
      "id": "multicolumn-index"
    },
    {
      "type": "related",
      "id": "postgres-analyze"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "HypoPG · Usage",
      "url": "https://hypopg.readthedocs.io/en/rel1_stable/usage.html",
      "checked": "2026-12-12",
      "scope": "가상 인덱스의 연결별 범위, 생성 함수와 일반 EXPLAIN 및 실제 실행의 차이"
    },
    {
      "title": "PostgreSQL 18 · 14.1.1 EXPLAIN Basics",
      "url": "https://www.postgresql.org/docs/18/using-explain.html",
      "checked": "2026-12-12",
      "scope": "계획 비용의 상대적 단위와 전송 시간의 구별"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "연결 A에서 가상 인덱스를 만든 뒤 EXPLAIN의 예상 비용이 600에서 120으로 내려갔습니다. 연결 B에서도 이 인덱스를 바로 조회에 사용할 수 있을까요? 실제 응답 시간이 5분의 1로 줄었다고 할 수 있을까요?",
    "answer": "가상 인덱스는 A의 연결 안에서 계획을 세울 때만 반영됩니다. B에는 보이지 않으며 A에서도 실제 데이터를 읽는 인덱스로 쓰이지 않습니다. 예상 비용은 5분의 1이지만 응답 시간은 실제 인덱스를 만든 시험 환경에서 측정해야 합니다."
  }
}
---

강의 이력 표에 인덱스를 하나 더 만들고 싶습니다. ‘학생 번호, 수강일’ 순서와 ‘수강일, 학생 번호’ 순서 중 어떤 구성이 조회 조건에 맞을지 먼저 비교합니다.

HypoPG를 설치한 실습용 데이터베이스에서 기준 쿼리의 EXPLAIN 결과를 기록합니다. 같은 연결에서 hypopg_create_index 함수로 후보의 정의를 등록합니다. 원본 행을 읽어 실제 인덱스를 채우는 단계는 없습니다.

다시 EXPLAIN을 실행하면 계획기가 그 후보를 선택하는지 볼 수 있습니다. 한 후보의 영향을 살핀 뒤 가상 인덱스를 정리하고 다른 후보도 같은 쿼리와 통계로 비교합니다.

EXPLAIN ANALYZE는 쿼리를 실제로 실행하므로 HypoPG의 가상 인덱스를 이용해 시간을 잴 수 없습니다. 실제 인덱스를 만든 실험에서는 자주 하는 조회뿐 아니라 새 수강 기록을 넣는 비용과 차지하는 용량도 확인합니다.
