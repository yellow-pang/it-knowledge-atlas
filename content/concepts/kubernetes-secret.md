---
{
  "id": "kubernetes-secret",
  "name": "Kubernetes 시크릿",
  "aliases": [
    "Kubernetes Secret",
    "쿠버네티스 민감 정보"
  ],
  "tags": [
    "접근 범위",
    "저장 시 암호화"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Kubernetes Secret은 민감한 값을 앱 이미지와 분리해 필요한 워크로드에 전달하는 객체입니다.",
  "summary": "일반 설정과 분리하면 읽을 수 있는 대상을 좁히는 정책을 세우기 좋습니다. Secret이라는 이름만으로 저장된 값이 암호화됐다고 판단하면 안 됩니다.",
  "relations": [
    {
      "id": "kubernetes-pod",
      "type": "prerequisite"
    },
    {
      "id": "kubernetes-configmap",
      "type": "compare"
    },
    {
      "id": "least-privilege",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Secrets",
      "url": "https://kubernetes.io/docs/concepts/configuration/secret/",
      "scope": "민감한 데이터를 별도 객체로 전달하는 방식과 Base64 인코딩, 저장 시 암호화 및 접근 제어 주의점",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "설정 화면에서 글자가 알아보기 어렵게 바뀌었습니다. 저장소 암호화를 적용했다고 보고해도 될까요?",
    "answer": "표시 형식이 달라진 것만으로는 알 수 없습니다. 인코딩과 암호화를 구분하고 실제 클러스터의 저장 시 암호화 설정을 확인합니다."
  }
}
---

하나의 파드에 정산 서버와 처리 속도를 기록하는 보조 컨테이너가 있습니다. 외부 결제사와 연결할 때 필요한 민감한 설정은 정산 서버만 읽으면 됩니다. 모든 컨테이너가 공유하는 일반 설정 파일에 넣을 필요가 없습니다.

해당 값을 별도 Secret으로 관리하고 사용하는 컨테이너에만 전달합니다. Secret 자체를 읽는 권한과 그 값을 사용하는 파드를 만들거나 바꿀 수 있는 권한도 함께 검토합니다. 실행 과정의 로그에 값이 출력되지 않는지도 확인합니다.

Secret의 data에 쓰이는 Base64는 바이트를 문자로 표현하는 인코딩입니다. 그 자체로 기밀성을 제공하지 않습니다. 실제 저장소의 암호화 설정과 백업의 접근 범위는 별도로 확인해야 합니다.
