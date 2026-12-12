---
{
  "id": "object-versioning",
  "name": "객체 버전 관리",
  "aliases": [
    "Object Versioning",
    "S3 Versioning",
    "객체 버저닝",
    "삭제 마커"
  ],
  "tags": [
    "Amazon S3",
    "버전 ID",
    "덮어쓰기",
    "복구"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "객체 버전 관리는 같은 키로 여러 번 저장한 내용을 서로 다른 버전으로 보관해 이전 상태를 다시 읽을 수 있게 하는 기능입니다.",
  "summary": "Amazon S3에서 버전 관리를 켜면 잘못 올린 파일 때문에 이전 버전을 잃을 위험이 줄어듭니다. 일반 삭제로 보이지 않는 객체와 이전 버전까지 영구 삭제된 객체는 복구 가능성이 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "cloud-storage-types"
    },
    {
      "type": "related",
      "id": "git-commit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Amazon S3 · Retaining multiple versions of objects",
      "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html",
      "checked": "2026-12-12",
      "scope": "덮어쓰기 시 버전 생성, 버전별 전체 객체 저장 및 비용"
    },
    {
      "title": "Amazon S3 · Deleting object versions",
      "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html",
      "checked": "2026-12-12",
      "scope": "버전 ID가 없는 삭제, 삭제 마커가 현재 버전일 때의 조회와 영구 삭제"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "처음부터 버전 관리가 켜진 S3 버킷에 같은 키로 4MB짜리 사진을 두 번 올리고 버전 ID 없이 한 번 삭제했습니다. 자동 정리 규칙은 없습니다. 일반 조회 결과, 남은 사진 데이터의 합계, 첫 사진을 읽는 방법을 말해 보세요. 메타데이터 크기는 무시합니다.",
    "answer": "현재 버전이 삭제 마커여서 일반 조회로는 사진을 찾을 수 없습니다. 사진 두 버전은 각각 4MB씩 총 8MB가 남습니다. 이전 버전 조회 권한으로 첫 버전 ID를 지정해 읽을 수 있습니다."
  }
}
---

도서관이 Amazon S3의 객체 보관 공간인 버킷에 안내도를 올립니다. 버전 관리가 켜진 버킷에서 ‘map.png’라는 키로 월요일에 2MB, 화요일에 3MB짜리 안내도를 저장합니다.

S3는 두 파일을 서로 다른 버전 ID로 구분합니다. 키만으로 조회하면 화요일 안내도가 보입니다. 월요일 버전 ID를 함께 지정하고 읽을 권한이 있다면 월요일 안내도도 받을 수 있습니다.

수요일에 버전 ID 없이 이 키를 삭제하면 삭제 표시인 마커가 현재 버전이 됩니다. 이제 일반 조회에서는 안내도를 찾지 못하지만 두 안내도는 이전 버전으로 남아 있습니다.

저장량을 계산할 때도 두 버전을 모두 셉니다. S3는 버전마다 객체 전체를 보관하므로 안내도 데이터만 2MB와 3MB를 더한 5MB입니다.

보관 정책으로 월요일 버전을 영구 삭제했다면 그 버전 ID를 알아도 여기서 되살릴 수 없습니다. 복구 계획을 세울 때는 버전 관리가 켜져 있는지와 이전 버전을 얼마나 오래 남기는지를 함께 확인합니다.
