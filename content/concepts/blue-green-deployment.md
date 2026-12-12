---
{
  "id": "blue-green-deployment",
  "name": "블루그린 배포",
  "aliases": [
    "Blue Green Deployment",
    "Blue-Green Deployment",
    "블루 그린 배포"
  ],
  "tags": [
    "트래픽 전환",
    "롤백",
    "스키마 호환성"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "블루그린 배포는 현재 운영 중인 환경과 새 버전을 준비할 환경을 따로 두고, 새 환경을 확인한 뒤 요청이 향하는 곳을 바꾸는 방식입니다.",
  "summary": "이전 환경을 유지하면 요청을 다시 돌릴 수 있습니다. 두 버전이 같은 데이터베이스를 쓴다면 새 버전이 남긴 데이터를 이전 버전도 읽을 수 있어야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "load-balancing"
    },
    {
      "type": "compare",
      "id": "kubernetes-rolling-update"
    },
    {
      "type": "related",
      "id": "database-table"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Martin Fowler · Blue Green Deployment",
      "url": "https://martinfowler.com/bliki/BlueGreenDeployment.html",
      "checked": "2026-12-12",
      "scope": "두 실행 환경 사이의 요청 전환, 데이터베이스 스키마의 하위 호환 및 단계별 변경"
    },
    {
      "title": "AWS · Deployment approaches",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/deployment-approaches.html",
      "checked": "2026-12-12",
      "scope": "Blue/green 방식의 이전 환경 유지와 트래픽 전환"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문제를 작성하고 원자료를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "이전 앱은 도서 표의 title 열을 읽고 새 앱은 book_name 열을 읽습니다. 같은 표에서 열 이름만 title에서 book_name으로 바꿨습니다. 새 앱의 오류로 요청을 이전 앱에 다시 보내면 조회가 복구될까요? 전환 전에 어떤 준비가 필요했나요?",
    "answer": "이전 앱이 찾는 title 열이 사라져 요청만 되돌려서는 복구되지 않습니다. 두 버전이 모두 읽을 수 있게 열을 함께 제공하고 전환 중 새로 쓰는 데이터도 일치하도록 준비한 뒤, 이전 앱이 더는 필요 없을 때 옛 열을 없앱니다."
  }
}
---

현재 학생들의 수강 신청을 처리하는 환경을 블루라고 부릅니다. 같은 서비스를 실행할 수 있는 그린 환경을 따로 마련하고 새 버전을 올립니다. 이때 학생들의 요청은 아직 블루로 갑니다.

먼저 시험용 요청을 그린으로 보내 과목 조회와 신청 취소가 제대로 되는지 확인합니다. 준비가 끝나면 요청을 나눠 보내는 장치에서 새 요청의 목적지를 그린으로 바꿉니다.

그린에서만 시간표가 잘못 표시된다면 이전 환경으로 요청을 다시 돌릴 수 있습니다. 이를 롤백이라고 합니다. 이전 환경을 바로 없애지 않는 이유입니다.

그런데 그린이 공용 데이터베이스에 이전 앱이 해석하지 못하는 신청 상태를 저장했다면 어떻게 될까요? 블루는 다시 요청을 받아도 그 신청을 처리하지 못합니다. 전환 기간에 두 버전이 모두 읽고 쓸 수 있도록 데이터 형식을 먼저 준비해야 합니다.
