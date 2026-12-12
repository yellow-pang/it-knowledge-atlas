---
{
  "id": "kubernetes-pod",
  "name": "Kubernetes 파드",
  "aliases": [
    "Kubernetes Pod",
    "쿠버네티스 파드"
  ],
  "tags": [
    "배치 단위",
    "네트워크 공유"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "파드는 Kubernetes에서 함께 배치하고 실행하는 하나 이상의 컨테이너 묶음으로 네트워크 환경과 지정한 볼륨을 공유할 수 있습니다.",
  "summary": "같은 파드의 컨테이너는 같은 노드에서 동작하고 IP 주소와 포트 공간을 함께 씁니다. 파일 공유에는 각 컨테이너가 볼 수 있는 저장 공간을 연결합니다.",
  "relations": [
    {
      "id": "container",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-service",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Pods",
      "url": "https://kubernetes.io/docs/concepts/workloads/pods/",
      "scope": "파드 단위의 공동 배치와 네트워크 네임스페이스, 볼륨을 사용한 자료 공유",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파드 안의 두 프로그램이 모두 8080번을 사용해야 합니다. 컨테이너 이름만 다르게 하면 충돌이 사라질까요?",
    "answer": "이름이 달라도 포트 공간은 같습니다. 같은 주소와 프로토콜이라면 한쪽 포트를 바꾸거나 별도 파드로 나누는 방안을 검토합니다."
  }
}
---

뉴스 서버와 문서 변환기를 한 파드에 넣었습니다. 서버는 파드 안에서 localhost와 변환기의 포트 번호로 요청을 보낼 수 있습니다. 두 컨테이너가 같은 주소의 같은 TCP 포트에서 각각 요청을 받으려 하면 충돌할 수 있습니다.

변환한 파일을 주고받으려면 공용 볼륨을 각 컨테이너의 알맞은 경로에 연결합니다. 같은 파드에 넣었다고 해서 각 이미지에 들어 있던 파일이나 쓰기 레이어가 자동으로 하나로 합쳐지지는 않습니다.

서버만 열 배로 늘리고 변환기는 한두 개로 유지해야 한다면 한 파드에 묶는 선택이 불리합니다. 파드 수를 늘릴 때 두 컨테이너가 함께 늘어나기 때문입니다. 서로 독립적으로 배포하고 싶은지도 함께 고려합니다.
