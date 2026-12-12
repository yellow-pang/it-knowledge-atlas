---
{
  "id": "kubernetes-job",
  "name": "Kubernetes 잡",
  "aliases": [
    "Kubernetes Job",
    "완료형 작업"
  ],
  "tags": [
    "성공 횟수",
    "병렬 처리"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Kubernetes Job은 정해진 작업이 성공적으로 끝나도록 파드를 만들고 필요할 때 실패한 실행을 다시 시도하는 리소스입니다.",
  "summary": "고정 완료 횟수 방식에서는 몇 번 성공해야 끝나는지와 동시에 몇 개를 실행하려는지를 각각 설정합니다. 전체 시도 수는 목표 성공 횟수보다 많을 수 있습니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Jobs",
      "url": "https://kubernetes.io/docs/concepts/workloads/controllers/job/",
      "scope": "고정 완료 횟수 방식의 completions와 parallelism, 재시도 한도 및 중복 실행 가능성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "완료 목표가 4이고 병렬도가 1입니다. 첫 파드가 성공하면 전체 작업도 끝날까요?",
    "answer": "동시에 실행할 파드 수의 목표는 하나이고 완료 조건은 네 번의 성공입니다. 첫 성공 뒤에도 세 번이 더 필요합니다."
  }
}
---

야간에 지역별 통계 여섯 건을 계산합니다. 작업을 꺼내는 절차는 이미 있고 각 파드가 한 건을 성공적으로 처리하면 종료합니다. 데이터베이스 부하를 고려해 한 번에 두 건씩 처리하려 합니다.

completions를 6으로 정하면 목표는 여섯 번의 성공입니다. parallelism을 2로 두면 동시에 두 파드를 실행하는 것을 목표로 합니다. 실패한 시도가 하나 있고 그 뒤 여섯 건이 정상 종료됐다면 모두 일곱 번 시도했을 수 있습니다.

실제 병렬도는 파드 생성과 종료, 자원 사정에 따라 달라집니다. 결과를 저장한 직후 실패하면 같은 일이 반복될 수도 있습니다. 결과를 작업 번호로 식별하고 재시도 한도를 넘겼을 때 무엇을 확인할지 정해 둡니다.
