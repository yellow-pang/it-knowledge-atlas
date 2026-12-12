---
{
  "id": "k6-checks-thresholds",
  "name": "k6의 응답 검사와 합격 기준",
  "aliases": [
    "k6 Checks",
    "k6 Thresholds",
    "성능 테스트 임계값"
  ],
  "tags": [
    "Grafana k6",
    "성공률",
    "종료 코드",
    "지속적 통합"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "k6의 응답 검사는 개별 결과가 조건을 만족하는지 기록하고, 임계값은 모아 놓은 지표로 전체 시험의 합격 여부를 판정합니다.",
  "summary": "요청마다 기대한 데이터가 있는지 살펴본 뒤 전체 검사 중 몇 퍼센트가 성공해야 통과할지 정합니다. 개별 검사 실패를 기록하는 것만으로는 시험 전체가 실패 상태로 끝나지 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "metrics"
    },
    {
      "type": "related",
      "id": "continuous-integration"
    },
    {
      "type": "related",
      "id": "k6-load-model"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Grafana k6 · Checks",
      "url": "https://grafana.com/docs/k6/latest/using-k6/checks/",
      "checked": "2026-12-12",
      "scope": "개별 검사 실패 기록과 전체 테스트의 종료 상태 구분"
    },
    {
      "title": "Grafana k6 · Thresholds",
      "url": "https://grafana.com/docs/k6/latest/using-k6/thresholds/",
      "checked": "2026-12-12",
      "scope": "집계한 지표에 대한 합격 조건과 임계값 위반 시 종료 코드"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "k6에서 검사 200건 중 198건이 성공했습니다. 검사 하나가 실패할 때마다 시험이 즉시 실패하나요? 유일한 합격 기준이 성공률 99% 이상일 때와 99% 초과일 때 각각 어떤 판정을 받나요?",
    "answer": "검사 실패만으로 시험이 즉시 실패하지는 않습니다. 성공률은 198÷200으로 정확히 99%입니다. 99% 이상은 통과하고 99% 초과는 통과하지 못해 종료 코드가 0이 아닌 값이 됩니다."
  }
}
---

준비한 검색어를 보내면 결과에 특정 도서가 있어야 합니다. 모든 요청이 정상 응답 코드를 받았더라도 일부 응답에 빈 목록이 담겼다면 기능은 기대대로 동작하지 않은 것입니다.

k6에서는 check로 응답마다 조건을 확인할 수 있습니다. 검색 요청마다 도서가 포함됐는지 한 번씩 검사했더니 백 번 중 두 번이 실패했습니다. 도구는 이 실패를 기록하며 나머지 시험을 계속합니다.

검사 성공률은 98÷100으로 98%입니다. 합격 기준을 성공률 99% 이상으로 정했다면 기준에 모자랍니다. 이런 판단 규칙을 임계값으로 설정하면 k6는 시험 종료 시 0이 아닌 종료 코드로 실패를 알릴 수 있습니다.

지속적 통합에서 종료 코드로 다음 단계를 결정한다면 검사만 만들고 임계값을 빼먹지 않았는지 확인하세요. 한 요청에 검사가 여러 개면 검사 성공률의 분모는 요청 수와 다를 수 있다는 점도 중요합니다.
