---
{
  "id": "kubernetes-configmap",
  "name": "Kubernetes 설정 맵",
  "aliases": [
    "ConfigMap",
    "컨피그맵"
  ],
  "tags": [
    "환경 변수",
    "설정 갱신"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "ConfigMap은 프로그램 이미지와 별도로 관리할 일반 설정을 키와 값으로 저장하는 Kubernetes 객체입니다.",
  "summary": "같은 이미지를 쓰면서 환경에 따라 다른 설정을 전달할 수 있습니다. 환경 변수로 전달할 때와 파일로 연결할 때는 값이 바뀌는 시점이 다릅니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · ConfigMaps",
      "url": "https://kubernetes.io/docs/concepts/configuration/configmap/",
      "scope": "기밀이 아닌 설정의 전달 방법과 환경 변수, 마운트 파일 및 subPath의 변경 반영 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "설정 파일 자체는 새 값인데 프로그램은 계속 이전 옵션을 사용합니다. 어디를 살펴볼까요?",
    "answer": "앱이 시작할 때만 설정을 읽고 메모리에 유지하는지 확인합니다. 변경된 파일을 다시 읽는 절차가 있어야 실행 중 적용됩니다."
  }
}
---

시험 환경에서는 한 화면에 책을 10권, 운영 환경에서는 30권씩 표시합니다. 두 환경에서 같은 앱 이미지를 쓰고 각 환경의 ConfigMap에 화면당 권수를 저장합니다. 컨테이너를 시작할 때 이 값을 환경 변수로 전달할 수 있습니다.

운영 중 30을 20으로 고쳐도 실행 중인 프로세스의 환경 변수는 저절로 바뀌지 않습니다. 새 설정으로 파드를 교체하거나 일반 볼륨 파일로 전달하고 앱이 바뀐 내용을 다시 읽도록 설계해야 합니다.

파일로 연결한 경우에도 노드에 변경이 전달되기까지 시간이 걸릴 수 있습니다. subPath로 특정 파일만 마운트한 경우에는 자동 갱신을 받지 못합니다. 변경 작업이 끝났는지는 실제 앱에서 읽은 값까지 확인해 판단합니다.
