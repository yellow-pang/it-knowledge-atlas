---
{
  "id": "kubernetes-resource-limit",
  "name": "Kubernetes 자원 사용 한도",
  "aliases": [
    "Resource Limits",
    "CPU Throttling",
    "OOM 종료"
  ],
  "tags": [
    "CPU 제한",
    "메모리 부족"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Kubernetes 자원 한도는 컨테이너 등이 사용할 수 있는 자원에 둔 상한으로 리눅스에서 CPU와 메모리에 서로 다르게 적용됩니다.",
  "summary": "CPU를 많이 요구하면 실행할 기회가 줄어 처리 시간이 늘어날 수 있습니다. 메모리 사용이 한도를 넘으면 프로세스가 종료될 수 있습니다.",
  "relations": [
    {
      "id": "kubernetes-resource-request",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Resource Management for Pods and Containers",
      "url": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
      "scope": "리눅스에서 CPU 사용량 조절과 메모리 부족 종료로 적용되는 한도의 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "프로그램은 계속 살아 있고 CPU 제한 시간이 크게 늘면서 응답이 늦습니다. 먼저 확인할 자원은 무엇일까요?",
    "answer": "CPU 한도와 실제 계산 수요를 비교합니다. 메모리 부족으로 종료된 흔적이 있는지도 별도로 구분합니다."
  }
}
---

사진 변환 컨테이너가 큰 원본을 처리합니다. 작은 사진보다 계산이 많아지고 동시에 메모리에 올려야 할 데이터도 커집니다. 처리 지연과 컨테이너 재시작이 함께 보고되더라도 두 현상의 원인이 다를 수 있습니다.

CPU 한도에 걸리면 커널이 일정 구간에 사용할 수 있는 CPU 시간을 제한합니다. 프로그램은 다음 실행 기회를 기다리며 느려질 수 있습니다. 메모리에서는 한도를 초과해 메모리 확보가 어려워지면 커널이 프로세스를 종료할 수 있습니다.

메모리 한도를 잠깐 넘긴 바로 그 순간에 항상 종료되는 것은 아닙니다. CPU 사용 제한 시간과 이전 종료 사유, 동시 처리한 사진 수를 함께 비교합니다. 지연만 보고 메모리 한도를 키우면 실제 병목을 놓칠 수 있습니다.
