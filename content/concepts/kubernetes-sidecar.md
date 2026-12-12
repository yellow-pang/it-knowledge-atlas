---
{
  "id": "kubernetes-sidecar",
  "name": "Kubernetes 사이드카 컨테이너",
  "aliases": [
    "Sidecar Container",
    "재시작 가능한 초기화 컨테이너"
  ],
  "tags": [
    "보조 프로세스",
    "파드 수명"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Kubernetes의 내장 사이드카는 초기화 단계에서 시작해 주 앱과 함께 동작하며 독립적으로 재시작할 수 있는 보조 컨테이너입니다.",
  "summary": "파일을 계속 수집하는 작업처럼 주 앱 실행 중에도 필요할 때 씁니다. 일반 초기화 컨테이너와 달리 보조 작업의 종료를 기다려야 다음 단계가 시작되는 구조가 아닙니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-init-container",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Sidecar Containers",
      "url": "https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/",
      "scope": "initContainers의 개별 restartPolicy와 시작 순서, 종료 순서 및 Job 완료 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "끝이 있는 일괄 작업에 내장 사이드카를 붙이면 보조 프로세스가 계속 살아 있어 작업 완료를 막을까요?",
    "answer": "Kubernetes의 내장 사이드카는 주 작업이 끝난 뒤 Job이 완료되는 것을 막지 않도록 처리됩니다. 일반 앱 컨테이너를 하나 더 둔 구성과 구별합니다."
  }
}
---

정산 프로그램이 처리 기록을 공유 볼륨에 남깁니다. 기록을 중앙으로 보내는 프로그램은 정산이 시작되기 전부터 준비돼 있어야 하고 정산 도중에도 새 줄을 계속 읽어야 합니다.

내장 사이드카를 지원하는 Kubernetes에서는 initContainers 항목에 보조 프로그램을 두고 그 항목의 restartPolicy를 Always로 지정합니다. 시작 조건을 충족하면 뒤의 컨테이너가 출발할 수 있으며 보조 프로그램은 계속 실행됩니다.

파드가 종료될 때 주 앱이 먼저 멈추고 사이드카는 뒤에 종료됩니다. 그렇더라도 남은 유예 시간이 짧으면 전송을 마치지 못할 수 있습니다. 정산 프로그램의 성공과 기록이 모두 도착했다는 확인은 따로 관리합니다.
