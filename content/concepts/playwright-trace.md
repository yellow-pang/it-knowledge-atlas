---
{
  "id": "playwright-trace",
  "name": "브라우저 테스트 실행 기록",
  "aliases": [
    "Trace Viewer"
  ],
  "tags": [
    "Playwright"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Playwright 실행 추적은 테스트의 동작과 당시 문서 상태, 네트워크 기록 등을 시간 순서에 따라 조사할 수 있는 자료입니다.",
  "summary": "마지막 오류만으로는 놓치기 쉬운 앞 단계의 변화를 찾습니다. 어떤 지점에서 예상과 실제가 처음 달라졌는지 비교합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "playwright-actionability"
    },
    {
      "type": "related",
      "id": "playwright-response"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Trace viewer | Playwright",
      "url": "https://playwright.dev/docs/trace-viewer-intro",
      "checked": "2026-12-12",
      "scope": "단계별 화면과 네트워크 기록"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "저장 요청은 성공했는데 목록에 새 행이 없습니다. 다음으로 어느 기록을 볼까요?",
    "answer": "성공 직후의 목록 갱신 요청과 문서 상태를 대조합니다. 응답에서 행이 빠졌는지 화면에 그리는 과정에서 빠졌는지 구분합니다."
  }
}
---

자동 검사에서만 ‘저장 완료’ 문구를 찾지 못했습니다. 테스트가 끝난 화면 한 장에는 빈 양식만 보입니다. 저장 버튼을 누르지 못했는지, 전송했지만 실패했는지 알기 어렵습니다.

Trace Viewer에서 클릭 직전과 직후의 문서 상태를 비교합니다. 입력값이 있었고 클릭도 끝났다면 같은 시간대의 저장 요청을 살핍니다. 400 응답이 있다면 어떤 값이 거부됐는지부터 확인합니다.

요청 자체가 없다면 그보다 앞선 입력 검증이나 동작 대상을 다시 봅니다. 추적 자료에는 입력 내용과 요청 정보가 담길 수 있으므로 예시 계정으로 재현하고 필요한 범위만 공유합니다.
