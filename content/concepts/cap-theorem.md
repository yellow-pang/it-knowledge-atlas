---
{
  "id": "cap-theorem",
  "name": "CAP 정리",
  "aliases": [
    "CAP Theorem",
    "브루어 정리",
    "네트워크 분단",
    "분할 내성",
    "선형화 가능성"
  ],
  "tags": [
    "분산 시스템",
    "일관성",
    "가용성",
    "통신 단절",
    "etcd"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "CAP 정리는 서버 사이의 통신이 끊길 수 있는 분산 시스템에서, 모든 읽기와 쓰기가 한 곳에서 처리된 것 같은 일관성과 정상 서버에 도착한 모든 요청의 처리를 동시에 보장할 수 없다는 결과입니다.",
  "summary": "통신이 끊긴 한쪽에서 새 값을 저장했습니다. 다른 쪽이 그 사실을 모른 채 옛 값을 돌려주면 최신 결과를 보장할 수 없습니다. 통신이 돌아올 때까지 무한히 기다리면 모든 요청을 처리한다는 약속이 깨집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "data-replication"
    },
    {
      "type": "related",
      "id": "majority-quorum"
    },
    {
      "type": "compare",
      "id": "eventual-consistency"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Seth Gilbert·Nancy Lynch · Brewer’s Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services",
      "url": "https://pld.cs.luc.edu/courses/353/spr11/notes/gilbert_lynch_brewer_proof.pdf",
      "checked": "2026-12-12",
      "scope": "2절 선형화 가능한 읽기·쓰기와 가용성, 3.1절 비동기 네트워크에서의 불가능성 증명"
    },
    {
      "title": "etcd 3.6 · Failure modes",
      "url": "https://etcd.io/docs/v3.6/op-guide/failures/",
      "checked": "2026-12-12",
      "scope": "Network partition 절의 과반 쪽 진행과 소수 쪽 처리 중단"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 저장소 A와 B의 값은 함께 0이었습니다. 통신이 끊긴 뒤 A에서 1로 변경이 완료됐고 그 후에 B에서 읽기를 시작했습니다. 다른 쓰기는 없습니다. B가 0을 반환하면 어떤 보장이 깨지나요? 단절이 영구적일 수도 있는데 B가 통신 복구만 기다리면 어떤 보장이 깨지나요?",
    "answer": "완료된 쓰기 뒤에 시작한 읽기이므로 0을 돌려주면 선형화 가능한 일관성이 깨집니다. 통신이 끝내 회복되지 않아 정상인 B가 읽기를 끝내지 못하면 CAP의 가용성이 깨집니다."
  }
}
---

두 서버 A와 B가 강의실 번호 301을 저장하고 있습니다. 두 서버는 모두 작동하지만 서로 메시지가 오가지 않습니다. 이런 상태를 네트워크 분단이라고 합니다. CAP의 P는 이런 분단도 고려하는 성질입니다.

관리자가 A에 강의실을 302로 바꾸고 성공 응답을 받았습니다. 그 뒤 B에 강의실을 물었습니다. 그 사이 다른 수정이 없다면 한 곳에서 순서대로 처리한 것처럼 302를 읽어야 합니다. CAP의 일관성(C)은 이렇게 완료된 작업들의 실제 순서를 존중하는 선형화 가능성을 뜻합니다.

B가 알고 있는 값은 301입니다. A에서 수정이 있었던 경우와 없었던 경우를 구별할 수 없으므로 301을 답하든 302를 추측하든 두 경우 모두에서 정확하다고 보장할 수 없습니다.

그렇다고 통신이 회복될 때까지 기다리면 단절이 끝나지 않을 때 답하지 못합니다. CAP의 가용성(A)은 정상 서버가 받은 요청이 언젠가는 연산 결과를 내야 한다는 조건입니다. 요청을 거절하기만 해서는 이 조건을 만족하지 못합니다.

예를 들어 etcd의 투표 서버 다섯 대가 세 대와 두 대로 갈라지면 과반을 확보한 쪽이 새 변경을 처리하고 소수 쪽은 확정하지 못합니다. CAP를 적용할 때는 이렇게 통신이 끊긴 상황에서 어느 쪽의 어떤 요청을 계속 처리할 수 있는지 살펴봅니다.
