---
{
  "id": "terraform-plan",
  "name": "Terraform 변경 계획 읽기",
  "aliases": [
    "Terraform Plan",
    "테라폼 플랜",
    "Infrastructure as Code",
    "IaC"
  ],
  "tags": [
    "인프라 코드",
    "상태 파일",
    "구성 차이",
    "변경 검토"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Terraform의 변경 계획은 코드로 적은 인프라의 목표 상태와 실제 자원을 비교해 어떤 생성·수정·삭제가 필요한지 적용 전에 보여 주는 결과입니다.",
  "summary": "코드가 그대로여도 관리 화면에서 서버 수를 바꾸었다면 계획에 변경이 나타날 수 있습니다. 검토할 때는 코드가 바뀐 부분과 실제 자원이 달라진 부분을 함께 살펴봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "cloud-computing"
    },
    {
      "type": "related",
      "id": "software-configuration-management"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "HashiCorp · terraform plan command reference",
      "url": "https://developer.hashicorp.com/terraform/cli/commands/plan",
      "checked": "2026-12-12",
      "scope": "기본 계획의 실제 자원 조회, 구성 대조와 미적용 상태, 임시 계획과 저장한 계획의 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "Terraform이 관리하는 단일 자원의 서버 수 속성은 코드에 3으로 적혀 있습니다. 관리자가 관리 화면에서만 5로 바꿨습니다. 이 속성은 직접 수정할 수 있고 변경 무시 설정은 없습니다. 기본 terraform plan은 어떤 변경을 제안할까요? 계획을 본 직후 실제 서버 수는 몇 대일까요?",
    "answer": "코드의 목표에 맞게 5에서 3으로 줄이는 변경을 제안합니다. 계획만 조회했으므로 실제 서버는 여전히 5대입니다. 변경이 의도한 것인지 적용 전에 확인해야 합니다."
  }
}
---

운영팀은 서버 묶음의 목표 크기를 세 대로 정해 Terraform 구성 파일에 적었습니다. Terraform은 코드가 가리키는 대상과 실제로 만들어진 자원을 연결하는 상태 정보를 관리합니다.

행사가 열리자 담당자가 클라우드 관리 화면에서 서버 묶음의 크기를 다섯 대로 바꿨습니다. 구성 파일에는 여전히 세 대라고 적혀 있습니다. 코드 변경 이력만 보아서는 차이를 찾기 어렵습니다.

기본 설정으로 terraform plan을 실행하면 Terraform은 관리 대상의 실제 상태를 읽고 구성과 대조합니다. 서버 수가 직접 변경 가능한 속성이고 차이를 무시하도록 설정하지 않았다면 다섯 대에서 세 대로 되돌리는 계획을 제안할 수 있습니다.

명령이 끝난 뒤에도 서버는 다섯 대입니다. 변경 계획은 검토 단계입니다. 다섯 대를 계속 유지하기로 했다면 목표 구성을 고친 뒤 그 결과를 다시 확인해야 합니다.

계획을 검토한 뒤 다른 작업자가 자원을 고칠 수도 있습니다. 저장하지 않은 예비 계획이 다음에도 같다고 가정하지 말고 실행할 최종 계획에서 영향받는 자원과 변경 방향을 다시 봅니다.
