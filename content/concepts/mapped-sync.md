---
{
  "id": "mapped-sync",
  "name": "매핑 영역의 동기화",
  "aliases": [
    "msync",
    "MS_SYNC",
    "MS_ASYNC"
  ],
  "tags": [
    "변경 페이지",
    "완료 대기"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "msync는 파일에 매핑된 메모리 영역에서 바뀐 내용을 파일 시스템과 동기화하는 호출입니다.",
  "summary": "다른 프로세스가 바뀐 데이터를 읽는 시점과 저장 장치로 반영되는 시점은 다를 수 있습니다. 다음 작업이 어떤 완료 조건에 기대는지 먼저 정합니다.",
  "relations": [
    {
      "id": "mapping-sharing",
      "type": "prerequisite"
    },
    {
      "id": "file-fsync",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · msync(2)",
      "url": "https://man7.org/linux/man-pages/man2/msync.2.html",
      "scope": "파일 매핑 변경을 반영할 범위 및 MS_SYNC와 MS_ASYNC의 완료 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "저장 완료를 사용자에게 표시하기 전에 공유 매핑의 특정 구간이 반영될 때까지 기다려야 합니다. 어떤 방식을 택하고 무엇을 확인할까요?",
    "answer": "MS_SYNC를 사용한 msync의 성공 여부를 확인합니다. 다른 화면에서 새 내용이 보이거나 비동기 요청이 돌아왔다는 사실만으로 완료를 선언하지 않습니다."
  }
}
---

지도 편집기가 공유 매핑한 한 구간의 색상을 바꿨습니다. 미리보기 프로그램이 새 색을 읽었다고 해서 파일 시스템이 해당 변경을 저장하는 절차까지 마쳤다고 결론 내릴 수는 없습니다.

리눅스에서 msync를 호출할 때에는 동기화할 메모리 시작 주소와 길이를 지정합니다. 일반적인 페이지 경계에 맞춘 시작 주소를 사용합니다. MS_SYNC를 선택하면 요청한 변경 반영이 끝날 때까지 기다리고 반환 결과도 확인합니다.

MS_ASYNC를 지정한 반환은 저장 완료를 확인하는 근거가 되지 않습니다. 전용 매핑에서 혼자 고친 결과를 원본 파일로 옮겨 주는 용도로도 쓸 수 없습니다. 애초에 파일에 전파되도록 설정한 변경인지부터 확인합니다.
