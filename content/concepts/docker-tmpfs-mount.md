---
{
  "id": "docker-tmpfs-mount",
  "name": "Docker 임시 메모리 마운트",
  "aliases": [
    "tmpfs Mount",
    "도커 임시 파일 시스템"
  ],
  "tags": [
    "임시 데이터",
    "리눅스"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Docker의 tmpfs 마운트는 리눅스 컨테이너가 실행되는 동안 메모리 기반 파일 시스템을 임시 작업 공간으로 연결합니다.",
  "summary": "중간 계산처럼 다시 만들 수 있는 파일을 두는 용도입니다. 컨테이너가 멈추면 내용도 없어지며 실제 메모리 사용량도 고려해야 합니다.",
  "relations": [
    {
      "id": "container",
      "type": "prerequisite"
    },
    {
      "id": "docker-managed-volume",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Docs · tmpfs mounts",
      "url": "https://docs.docker.com/engine/storage/tmpfs/",
      "scope": "리눅스 tmpfs 마운트의 중지 시 수명, 크기 제한과 스왑 가능성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "중단된 변환을 다음 기동 때 마지막 처리 지점부터 이어가야 합니다. 진행 기록을 tmpfs에만 써도 될까요?",
    "answer": "중지하면 기록이 사라집니다. 진행 지점은 다시 연결할 수 있는 저장소에 남기고 재생성이 쉬운 조각만 임시 공간에 둡니다."
  },
  "comparisonTable": {
    "caption": "컨테이너 파일의 보존 기준",
    "columns": [
      "방식",
      "원본을 관리하는 곳",
      "수명 기준"
    ],
    "rows": [
      [
        "이름 있는 볼륨",
        "Docker",
        "볼륨을 유지하는 동안"
      ],
      [
        "바인드 마운트",
        "호스트 경로",
        "원본 파일을 유지하는 동안"
      ],
      [
        "tmpfs",
        "메모리 기반 파일 시스템",
        "컨테이너가 멈출 때까지"
      ]
    ]
  }
}
---

이미지 변환기가 원본을 여러 조각으로 나눈 뒤 최종 그림 한 장을 만듭니다. 조각은 다음 실행에서 다시 쓸 필요가 없습니다. 이 임시 폴더에 tmpfs를 연결하고 결과 파일은 별도 저장소에 쓰도록 나눌 수 있습니다.

컨테이너가 중지되면 임시 마운트의 내용은 유지되지 않습니다. 정확히 같은 컨테이너를 다시 시작해도 이전 작업의 조각이 남아 있다고 가정할 수 없습니다. 작업을 다시 시작할 때 원본을 어디서 구할지 정해야 합니다.

큰 이미지를 동시에 처리하면 임시 파일이 메모리 부담을 늘립니다. 마운트의 용량 한도와 동시 작업 수를 함께 검토합니다. 호스트에서 스왑을 사용하면 일부가 디스크에 기록될 수도 있어 민감한 데이터의 저장 여부를 판단할 때 주의합니다.
