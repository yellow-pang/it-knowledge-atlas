---
{
  "id": "unlinked-open-file",
  "name": "이름이 사라진 열린 파일",
  "aliases": [
    "unlink",
    "열린 파일 삭제"
  ],
  "tags": [
    "공간 회수",
    "파일 수명"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "열려 있는 일반 파일은 마지막 디렉터리 항목을 지운 뒤에도 열린 참조가 남아 있는 동안 사용할 수 있습니다.",
  "summary": "파일 이름으로 다시 찾을 수 있는지와 이미 열어 둔 파일에 쓸 수 있는지는 서로 다른 질문입니다. 로그 이름이 사라져도 디스크 사용량이 바로 줄지 않을 수 있습니다.",
  "relations": [
    {
      "id": "hard-link",
      "type": "prerequisite"
    },
    {
      "id": "open-file-description",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · unlink(2)",
      "url": "https://man7.org/linux/man-pages/man2/unlink.2.html",
      "scope": "마지막 링크 제거와 사용 중인 파일이 사라지는 시점",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "다운로드가 파일을 열고 전송하던 중 유일한 이름이 사라졌습니다. 기존 전송과 같은 경로를 새로 여는 요청에는 어떤 차이가 있나요?",
    "answer": "기존 전송은 열린 참조로 계속 읽을 수 있습니다. 이름을 새로 만들지 않았다면 그 경로를 다시 찾는 요청은 파일을 열 수 없습니다."
  }
}
---

프로그램이 출력 파일 result.log를 열어 매분 한 줄씩 기록합니다. 별도의 관리 작업이 유일한 이름인 result.log를 제거했습니다. 파일 목록에서는 해당 이름이 사라졌습니다.

프로그램은 매번 이름으로 검색하지 않고 기존 디스크립터를 쓰고 있습니다. 그래서 여전히 같은 파일에 쓸 수 있습니다. 같은 경로를 새로 만들어도 이미 열린 번호가 가리키는 대상은 바뀌지 않습니다.

다른 연결이나 매핑이 없는 예라면 마지막으로 열린 참조까지 닫을 때 기존 공간을 재사용할 수 있게 됩니다. 이름을 기준으로 합산한 크기와 실제 사용량이 다를 때는 계속 열어 둔 파일도 점검 대상입니다.
