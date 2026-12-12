---
{
  "id": "file-access-advice",
  "name": "열린 파일의 읽기 패턴 힌트",
  "aliases": [
    "posix_fadvise",
    "POSIX_FADV_SEQUENTIAL",
    "POSIX_FADV_RANDOM"
  ],
  "tags": [
    "미리 읽기",
    "파일 입출력"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "posix_fadvise는 열린 파일에서 예상하는 접근 방식을 파일 디스크립터와 바이트 구간으로 운영체제에 알리는 함수입니다.",
  "summary": "리눅스의 순차·임의 접근 힌트는 해당 열기 인스턴스의 미리 읽기 정책에 영향을 줍니다. 지정 구간과 정책이 적용되는 범위를 구분해야 합니다.",
  "relations": [
    {
      "id": "open-file-description",
      "type": "prerequisite"
    },
    {
      "id": "mapping-access-advice",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · posix_fadvise(2)",
      "url": "https://man7.org/linux/man-pages/man2/posix_fadvise.2.html",
      "scope": "리눅스에서 NORMAL, SEQUENTIAL, RANDOM이 미리 읽기 창에 미치는 영향과 다른 열기 인스턴스의 범위",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "메모리에 매핑하지 않은 녹음 파일을 순서대로 읽으려 합니다. 주소를 전달해야 접근 패턴을 알릴 수 있나요?",
    "answer": "posix_fadvise에 열린 파일의 디스크립터와 파일 구간을 주면 됩니다. 매핑 주소 범위에 적용하는 madvise와 입력이 다릅니다."
  }
}
---

통계 프로그램이 로그를 두 번 열었습니다. 한쪽은 파일 처음부터 끝까지 합계를 내고, 다른 쪽은 오류 목록에 적힌 위치만 띄엄띄엄 읽습니다. 첫 번째 작업에는 이어질 데이터를 함께 가져오는 동작이 유리할 수 있습니다.

리눅스에서 POSIX_FADV_SEQUENTIAL은 기본 미리 읽기 창을 두 배로 넓히고 POSIX_FADV_RANDOM은 파일 미리 읽기를 끕니다. POSIX_FADV_NORMAL로 장치의 기본 설정을 다시 선택할 수도 있습니다.

이 세 힌트의 정책은 구간을 좁게 지정해도 해당 열린 파일 전체에 적용됩니다. 같은 경로를 별도로 연 쪽의 정책은 바뀌지 않습니다. 하나의 디스크립터를 복제한 경우에는 열린 파일 설명을 공유한다는 점도 고려합니다.
