---
{
  "id": "serverless-computing",
  "name": "서버리스 컴퓨팅",
  "aliases": [
    "Serverless Computing",
    "서버리스",
    "서버리스컴퓨팅",
    "Serverless"
  ],
  "tags": [
    "AWS Lambda",
    "콜드 스타트",
    "실행 환경"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "서버리스 컴퓨팅은 서비스 제공자가 서버 준비와 관리를 맡고 개발자는 실행할 코드나 작업을 지정하는 방식입니다.",
  "summary": "파일이 올라올 때마다 함수를 실행하도록 설정할 수 있습니다. 코드를 컨테이너 이미지로 묶더라도 그 코드를 돌릴 서버를 누가 관리하는지는 별도의 선택입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "container-image"
    },
    {
      "type": "related",
      "id": "virtual-machine"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "AWS Lambda · What is AWS Lambda?",
      "url": "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html",
      "checked": "2026-12-12",
      "scope": "서버 관리와 확장 책임, 이벤트에 연결한 함수 실행 및 실행 간 상태 보존의 한계"
    },
    {
      "title": "AWS Lambda · 컨테이너 이미지로 이벤트 함수 만들기",
      "url": "https://docs.aws.amazon.com/lambda/latest/dg/images-create.html",
      "checked": "2026-12-12",
      "scope": "함수 배포에 쓸 수 있는 파일 형식과 Lambda 호환 이미지 요건"
    },
    {
      "title": "AWS Lambda · 실행 환경 수명 주기",
      "url": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html",
      "checked": "2026-12-12",
      "scope": "새 실행 환경의 초기화에 따른 지연과 기존 환경 재사용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "표지 미리보기 함수를 Lambda용 컨테이너 이미지로 묶었습니다. 파일 업로드 때 AWS Lambda가 실행한다면 개발자와 AWS는 각각 무엇을 맡을까요? 새 환경에서 실행이 늦어질 수 있는 이유도 말해 보세요.",
    "answer": "개발자는 변환 코드와 이미지, 실행 조건을 준비하고 AWS는 기반 서버 관리와 실행 환경 확장을 맡습니다. 새 환경에서는 코드와 실행 환경을 준비하는 초기화 시간이 더 들 수 있습니다."
  }
}
---

도서 표지가 올라올 때마다 작은 미리보기를 만듭니다. 직접 가상 머신을 운영한다면 변환 프로그램과 함께 그 프로그램이 돌아갈 서버의 운영체제도 관리해야 합니다.

AWS Lambda의 이벤트 함수로 같은 일을 한다고 합시다. 개발자는 표지를 줄이는 코드와 필요한 라이브러리를 준비합니다. 원본 저장소에 파일이 올라오면 함수가 실행되도록 연결하고, 완성된 미리보기는 별도 저장소에 씁니다.

AWS는 기반 서버를 관리하고 요청량에 맞춰 실행 환경을 늘리거나 줄입니다. 이때 개발자는 Lambda의 실행 요건에 맞춘 컨테이너 이미지로 함수를 배포할 수도 있습니다. 이미지는 코드를 묶는 형식이고, 서버리스는 실행 환경의 관리를 맡기는 방식입니다.

새 환경을 준비하며 코드를 불러오고 초기화하는 시간을 콜드 스타트라고 합니다. 기존 환경을 다시 쓸 때보다 응답이 늦어질 수 있습니다. 다음 호출이 같은 환경을 쓴다는 보장도 없으므로, 나중에 필요한 미리보기를 함수의 임시 공간에만 남기면 안 됩니다.
