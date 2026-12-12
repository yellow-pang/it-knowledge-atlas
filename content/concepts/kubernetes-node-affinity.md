---
{
  "id": "kubernetes-node-affinity",
  "name": "Kubernetes 노드 선호도",
  "aliases": [
    "Node Affinity",
    "노드 어피니티"
  ],
  "tags": [
    "필수 조건",
    "선호 조건"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "노드 선호도는 노드에 붙은 레이블을 기준으로 파드를 둘 수 있는 필수 조건과 가능하면 따를 선호 조건을 표현합니다.",
  "summary": "실행 자체에 필요한 장비는 필수로, 가까울수록 좋은 자료 위치는 선호로 정할 수 있습니다. 필수 조건이 과하면 배치할 자리가 사라집니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-label-selector",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Assigning Pods to Nodes",
      "url": "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/",
      "scope": "노드 레이블에 대한 required 및 preferred 조건과 IgnoredDuringExecution의 의미",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "모든 적격 노드가 선호한 지역 밖에 있으면 배치는 반드시 실패하나요?",
    "answer": "지역이 선호 조건에만 있다면 다른 지역도 가능합니다. 장비 같은 필수 조건과 나머지 배치 제약을 만족하는 노드가 있는지 봅니다."
  }
}
---

영상 처리 작업은 특정 장치가 반드시 필요하고 입력 파일이 있는 지역에서 실행하면 전송 비용이 줄어듭니다. 장치가 달렸다는 레이블은 필수 조건으로, 입력 파일과 지역이 같다는 레이블은 선호 조건으로 둡니다.

스케줄러는 필수 조건을 만족하는 노드를 남기고 선호 조건에는 점수를 줍니다. 가까운 지역에 맞는 장치가 없으면 다른 지역의 적합한 장비도 후보가 됩니다. 다른 점수와 자원 조건도 함께 적용됩니다.

조건 이름에 IgnoredDuringExecution이 붙어 있다면 배치 뒤에 노드 레이블이 바뀌어도 그 변경만으로 실행 중인 파드를 내보내지는 않습니다. 다음 배치 때 만족할 조건과 지금도 장비가 정상인지 확인하는 일은 다릅니다.
