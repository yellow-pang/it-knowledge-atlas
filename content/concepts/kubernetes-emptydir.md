---
{
  "id": "kubernetes-emptydir",
  "name": "파드의 임시 공유 볼륨",
  "aliases": [
    "emptyDir",
    "파드 임시 저장소"
  ],
  "tags": [
    "공유 폴더",
    "파드 교체"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "emptyDir는 파드가 노드에 배치될 때 비어 있는 상태로 생겨 그 파드의 여러 컨테이너가 함께 쓸 수 있는 임시 볼륨입니다.",
  "summary": "같은 파드 안에서 컨테이너만 다시 시작하면 파일을 계속 쓸 수 있습니다. 파드가 노드에서 제거되면 이 볼륨의 자료도 사라집니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    },
    {
      "id": "docker-tmpfs-mount",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Volumes",
      "url": "https://kubernetes.io/docs/concepts/storage/volumes/",
      "scope": "emptyDir의 파드 단위 수명, 컨테이너 재시작 시 보존 및 메모리 기반 매체",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "어제와 같은 이름의 파드가 다시 생겼는데 임시 자료가 없습니다. 이름이 같으면 기존 볼륨을 찾을 수 있나요?",
    "answer": "새 파드라면 별개의 emptyDir를 받습니다. 파드의 이름보다 실제 객체가 유지됐는지와 자료를 장기 보존할 위치가 중요합니다."
  }
}
---

보고서 작성기가 원고를 만들고 같은 파드의 변환기가 이를 문서로 바꿉니다. 두 컨테이너에 같은 emptyDir를 연결하면 작성기가 남긴 파일을 변환기가 읽을 수 있습니다. 각각의 컨테이너에서 보이는 경로 이름은 달라도 됩니다.

변환 프로그램만 실패해 같은 파드에서 컨테이너가 다시 시작하면 남아 있던 원고를 이용할 수 있습니다. 그러나 배포로 파드 전체가 교체되면 새 파드는 다른 빈 공간에서 출발하므로 원고를 자동으로 이어받지 못합니다.

기본 저장 매체는 노드 환경에 달려 있으며 메모리를 지정할 수도 있습니다. 메모리 기반 공간에 큰 자료를 저장하면 메모리 사용량에도 영향을 줍니다. 재생성할 수 없는 최종 문서는 파드 밖의 저장소로 옮깁니다.
