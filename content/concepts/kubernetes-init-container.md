---
{
  "id": "kubernetes-init-container",
  "name": "Kubernetes 초기화 컨테이너",
  "aliases": [
    "Init Container",
    "초기 준비 컨테이너"
  ],
  "tags": [
    "실행 순서",
    "기동 조건"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "일반 초기화 컨테이너는 파드의 앱 컨테이너를 시작하기 전에 준비 작업을 끝내도록 지정한 컨테이너입니다.",
  "summary": "여러 개를 두면 앞의 작업이 성공적으로 끝나야 다음 작업이 시작됩니다. 준비 과정이 다시 실행돼도 올바른 결과가 나오도록 설계합니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Init Containers",
      "url": "https://kubernetes.io/docs/concepts/workloads/pods/init-containers/",
      "scope": "일반 초기화 컨테이너의 순차 완료와 실패 시 재시도, 반복 실행을 고려한 작성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "초기화 작업 두 개 중 첫 번째가 파일을 만들고 종료하지 않습니다. 두 번째와 본 프로그램이 대기하는 이유는 무엇일까요?",
    "answer": "일반 초기화 컨테이너는 파일 생성만으로 성공한 것이 아닙니다. 첫 작업이 성공 상태로 종료돼야 두 번째가 시작되고 이후 앱도 시작할 수 있습니다."
  }
}
---

오프라인 검색 앱이 시작하기 전에 사전 파일을 받고 색인을 만들어야 합니다. 하나의 초기화 컨테이너가 공유 볼륨으로 사전을 내려받고 두 번째가 그 파일을 읽어 색인을 만들도록 정합니다.

첫 번째가 성공적으로 끝나기 전까지 두 번째는 시작하지 않습니다. 두 번째까지 성공한 뒤 앱이 색인을 읽기 시작합니다. 다운로드 중 오류가 나 다시 실행되면 절반만 쓴 파일을 완성본으로 착각하지 않도록 점검해야 합니다.

준비가 끝나도 계속 실행되는 감시 프로그램을 일반 초기화 컨테이너에 넣으면 다음 작업으로 넘어가지 못합니다. 시작 전에 한 번 완료해야 하는 일과 앱이 실행되는 동안 계속할 일을 구분해 배치합니다.
