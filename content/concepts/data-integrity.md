---
{
  "id": "data-integrity",
  "name": "정보의 무결성",
  "aliases": [
    "무결성",
    "Data integrity",
    "Information integrity"
  ],
  "tags": [
    "정보보호 3요소",
    "CIA",
    "변경 통제",
    "훼손",
    "정보보안기사 학습"
  ],
  "domains": [
    "security"
  ],
  "definition": "정보의 무결성은 허용되지 않은 변경이나 삭제로부터 정보를 보호해 신뢰할 수 있는 상태를 유지하는 성질입니다.",
  "summary": "성적 정정 절차를 거친 수정과 파일 복사 중 생긴 손상은 모두 값이 달라진 경우입니다. 변경을 판단하려면 어느 판본을 기준으로 삼았고 어떤 과정이 허용됐는지 확인합니다.",
  "relations": [
    {
      "type": "related",
      "id": "cryptographic-hash"
    },
    {
      "type": "related",
      "id": "check-constraint"
    },
    {
      "type": "compare",
      "id": "confidentiality"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST FIPS 199 · Security Objectives",
      "url": "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.199.pdf",
      "checked": "2026-12-12",
      "scope": "3절 Integrity의 부적절한 변경·파괴 방지와 허가되지 않은 변경에 따른 손실"
    },
    {
      "title": "NIST CSRC · Cryptographic hash function",
      "url": "https://csrc.nist.gov/glossary/term/Cryptographic_hash_function",
      "checked": "2026-12-12",
      "scope": "해시 함수의 입력과 고정 길이 출력, 서로 다른 입력의 충돌에 대한 저항성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 기술 자료를 대조하고 설명·예시와 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "교재 가격을 1만 원에서 1만 2천 원으로 정식 승인해 바꿨습니다. 그런데 배포본에는 변환 오류로 2천 원이 실렸습니다. 두 변경 중 어느 단계에 무결성 문제가 있나요? 양수만 허용하는 검사로 잡을 수 있을까요?",
    "answer": "승인된 가격 변경은 허용한 절차입니다. 배포본을 만드는 중에 승인된 값이 훼손됐습니다. 2천 원도 양수이므로 이 검사만으로는 부족하고 승인본의 가격과 비교해야 합니다."
  }
}
---

학생의 성적을 78점에서 87점으로 고쳤습니다. 담당 교사가 채점 결과를 다시 확인하고 학교가 정한 절차로 정정했다면, 값이 바뀌었다는 사실만으로 무결성에 문제가 있다고 보기는 어렵습니다.

다른 시스템으로 점수를 옮길 때 가져오기 설정이 잘못돼 확정 점수 87점 대신 정정 전 점수 78점이 저장됐습니다. 두 숫자 모두 0점부터 100점 사이여서 범위 검사는 통과합니다. 승인한 점수가 유지됐는지 보려면 학생과 과목을 맞춘 뒤 원본의 값과 비교해야 합니다.

파일을 바이트 단위로 그대로 복사하는 작업이라면 신뢰할 수 있는 원본의 해시값과 복사본의 해시값을 같은 방식으로 계산해 대조할 수도 있습니다. 값이 다르면 두 파일의 내용이 다릅니다.

파일 형식을 바꾸는 작업에서는 글자 인코딩만 달라져도 파일의 바이트가 바뀝니다. 이때 지켜야 할 대상이 파일 전체인지 학생별 점수인지 먼저 정합니다.
