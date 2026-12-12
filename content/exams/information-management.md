---
{
  "tracks": [
    {
      "id": "information-management",
      "name": "정보관리기술사",
      "source": {
        "title": "Q-Net 종목 정보",
        "url": "https://www.q-net.or.kr/crf005.do?gSite=Q&id=crf00503s02&jmCd=0601&jmInfoDivCcd=A0",
        "checked": "2026-11-01",
        "scope": "종목명과 출제기준 적용 기간"
      }
    }
  ],
  "syllabi": [
    {
      "id": "information-management-2023-2026",
      "trackId": "information-management",
      "start": "2023-01-01",
      "end": "2026-12-31",
      "source": {
        "title": "Q-Net 정보관리기술사 2023~2026 출제기준",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5210754&brdId=Q006&gSite=Q&id=cst00602",
        "checked": "2026-11-01",
        "scope": "첨부 HWP 필기 출제기준 표: 주요항목 3 자료처리 및 세부항목 3 DBMS과 분산파일처리"
      },
      "verification": "verified",
      "review": "2026-11-01 AI 원문 대조: 첨부 HWP의 적용 기간 확인; 독립 검토 전"
    },
    {
      "id": "information-management-2027-2030",
      "trackId": "information-management",
      "start": "2027-01-01",
      "end": "2030-12-31",
      "source": {
        "title": "Q-Net 2027~2030 출제기준 자료실",
        "url": "https://www.q-net.or.kr/cst006.do?id=cst00601&code=1202&gSite=Q",
        "checked": "2026-11-01",
        "scope": "자료실에서 정보관리기술사 검색 → 2027~2030 기준 선택; 보고서 1~2쪽의 적용 기간, 필기 주요·세부항목"
      },
      "verification": "verified",
      "review": "2026-11-01 AI 원문 대조: Q-Net 뷰어 1쪽 적용 기간; 독립 검토 전"
    }
  ],
  "areas": [
    {
      "id": "im-2023-data-processing",
      "syllabusId": "information-management-2023-2026",
      "name": "자료처리",
      "source": {
        "title": "Q-Net 정보관리기술사 2023~2026 출제기준",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5210754&brdId=Q006&gSite=Q&id=cst00602",
        "checked": "2026-11-01",
        "scope": "첨부 HWP 필기 출제기준 표: 주요항목 3 자료처리 및 세부항목 3 DBMS과 분산파일처리"
      },
      "verification": "verified",
      "review": "2026-11-01 AI 원문 대조: 필기 주요항목 3; 독립 검토 전"
    },
    {
      "id": "im-2023-dbms-distributed-files",
      "syllabusId": "information-management-2023-2026",
      "parentId": "im-2023-data-processing",
      "name": "DBMS과 분산파일처리",
      "source": {
        "title": "Q-Net 정보관리기술사 2023~2026 출제기준",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5210754&brdId=Q006&gSite=Q&id=cst00602",
        "checked": "2026-11-01",
        "scope": "첨부 HWP 필기 출제기준 표: 주요항목 3 자료처리 및 세부항목 3 DBMS과 분산파일처리"
      },
      "verification": "verified",
      "review": "2026-11-01 AI 원문 대조: 필기 자료처리의 세부항목 3; 독립 검토 전"
    },
    {
      "id": "im-2027-data-processing",
      "syllabusId": "information-management-2027-2030",
      "name": "자료처리",
      "source": {
        "title": "Q-Net 2027~2030 출제기준 자료실",
        "url": "https://www.q-net.or.kr/cst006.do?id=cst00601&code=1202&gSite=Q",
        "checked": "2026-11-01",
        "scope": "자료실에서 정보관리기술사 검색 → 2027~2030 기준 선택; 보고서 1~2쪽의 적용 기간, 필기 주요·세부항목"
      },
      "verification": "verified",
      "review": "2026-11-01 AI 원문 대조: 보고서 2쪽 필기 주요항목 3; 독립 검토 전"
    },
    {
      "id": "im-2027-dbms-distributed-files",
      "syllabusId": "information-management-2027-2030",
      "parentId": "im-2027-data-processing",
      "name": "DBMS과 분산파일처리",
      "source": {
        "title": "Q-Net 2027~2030 출제기준 자료실",
        "url": "https://www.q-net.or.kr/cst006.do?id=cst00601&code=1202&gSite=Q",
        "checked": "2026-11-01",
        "scope": "자료실에서 정보관리기술사 검색 → 2027~2030 기준 선택; 보고서 1~2쪽의 적용 기간, 필기 주요·세부항목"
      },
      "verification": "verified",
      "review": "2026-11-01 AI 원문 대조: 보고서 2쪽 필기 자료처리의 세부항목 3; 독립 검토 전"
    }
  ],
  "areaRelations": [
    {
      "conceptId": "isolation-level",
      "areaId": "im-2023-dbms-distributed-files",
      "reason": "격리 수준은 DBMS의 동시 트랜잭션 처리에 관한 개념으로, 공식 세부항목 DBMS 관련 학습에 해당한다. 기준 원문이 격리 수준을 명시한 것은 아니다.",
      "verification": "verified",
      "review": "2026-11-01 AI 대조: 기준 항목과 개념 설명을 비교한 해석; 독립 검토 전"
    },
    {
      "conceptId": "isolation-level",
      "areaId": "im-2027-dbms-distributed-files",
      "reason": "격리 수준은 DBMS의 동시 트랜잭션 처리에 관한 개념으로, 공식 세부항목 DBMS 관련 학습에 해당한다. 기준 원문이 격리 수준을 명시한 것은 아니다.",
      "verification": "verified",
      "review": "2026-11-01 AI 대조: 기준 항목과 개념 설명을 비교한 해석; 독립 검토 전"
    }
  ],
  "papers": [
    {
      "id": "information-management-137",
      "trackId": "information-management",
      "session": 137,
      "year": 2025,
      "source": {
        "title": "Q-Net 제137회 정보관리기술사 문제지",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5242749&brdId=Q006&code=1203&gSite=Q&id=cst00602",
        "checked": "2026-11-01",
        "scope": "게시물 제목과 첨부 문제지 존재; 개별 문항은 별도 항목에 기록"
      },
      "verification": "needs_review"
    },
    {
      "id": "information-management-137-3-4",
      "trackId": "information-management",
      "session": 137,
      "year": 2025,
      "period": 3,
      "question": 4,
      "location": "첨부 PDF 파일 4쪽 (상단 3교시; 하단 인쇄 표기는 2-1)",
      "source": {
        "title": "Q-Net 제137회 정보관리기술사 문제지",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5242749&brdId=Q006&code=1203&gSite=Q&id=cst00602",
        "checked": "2026-11-01",
        "scope": "첨부 PDF 파일 4쪽 상단 3교시, 4번의 격리 수준과 이상 현상 확인"
      },
      "verification": "verified",
      "review": "2026-11-01 AI 원문 대조: 교시·번호·주제; 독립 검토 전"
    },
    {
      "id": "information-management-137-1-7",
      "trackId": "information-management",
      "session": 137,
      "year": 2025,
      "period": 1,
      "question": 7,
      "location": "첨부 PDF 1쪽 상단 1교시, 7번",
      "source": {
        "title": "Q-Net 제137회 정보관리기술사 문제지",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5242749&brdId=Q006&code=1203&gSite=Q&id=cst00602",
        "checked": "2026-12-12",
        "scope": "제137회 1교시 7번 주제 대조 · 트랜스포머와 MoE"
      },
      "verification": "verified",
      "review": "2026-12-12 AI가 공식 PDF의 교시 표시와 문항 번호·주제를 대조함. 사람의 독립 검토 전."
    },
    {
      "id": "information-management-137-1-1",
      "trackId": "information-management",
      "session": 137,
      "year": 2025,
      "period": 1,
      "question": 1,
      "location": "첨부 PDF 1쪽 상단 1교시, 1번",
      "source": {
        "title": "Q-Net 제137회 정보관리기술사 문제지",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5242749&brdId=Q006&code=1203&gSite=Q&id=cst00602",
        "checked": "2026-12-12",
        "scope": "제137회 1교시 1번 주제 대조 · 내부·외부 동적 라우팅"
      },
      "verification": "verified",
      "review": "2026-12-12 AI가 공식 PDF의 교시와 문항 번호·범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "id": "information-management-137-1-12",
      "trackId": "information-management",
      "session": 137,
      "year": 2025,
      "period": 1,
      "question": 12,
      "location": "첨부 PDF 1쪽 상단 1교시, 12번",
      "source": {
        "title": "Q-Net 제137회 정보관리기술사 문제지",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5242749&brdId=Q006&code=1203&gSite=Q&id=cst00602",
        "checked": "2026-12-12",
        "scope": "제137회 1교시 12번 주제 대조 · 이진 탐색 트리"
      },
      "verification": "verified",
      "review": "2026-12-12 AI가 공식 PDF의 교시와 문항 번호·범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "id": "information-management-137-2-1",
      "trackId": "information-management",
      "session": 137,
      "year": 2025,
      "period": 2,
      "question": 1,
      "location": "첨부 PDF 2쪽 상단 2교시, 1번",
      "source": {
        "title": "Q-Net 제137회 정보관리기술사 문제지",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5242749&brdId=Q006&code=1203&gSite=Q&id=cst00602",
        "checked": "2026-12-12",
        "scope": "제137회 2교시 1번 주제 대조 · 캐시 쓰기 정책과 일관성"
      },
      "verification": "verified",
      "review": "2026-12-12 AI가 공식 PDF의 교시와 문항 번호·범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "id": "information-management-137-2-5",
      "trackId": "information-management",
      "session": 137,
      "year": 2025,
      "period": 2,
      "question": 5,
      "location": "첨부 PDF 3쪽 상단 2교시, 5번",
      "source": {
        "title": "Q-Net 제137회 정보관리기술사 문제지",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5242749&brdId=Q006&code=1203&gSite=Q&id=cst00602",
        "checked": "2026-12-12",
        "scope": "제137회 2교시 5번 주제 대조 · 동적 테스트와 명세 기반 기법"
      },
      "verification": "verified",
      "review": "2026-12-12 AI가 공식 PDF의 교시와 문항 번호·범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "id": "information-management-137-3-1",
      "trackId": "information-management",
      "session": 137,
      "year": 2025,
      "period": 3,
      "question": 1,
      "location": "첨부 PDF 4쪽 상단 3교시, 1번",
      "source": {
        "title": "Q-Net 제137회 정보관리기술사 문제지",
        "url": "https://www.q-net.or.kr/cst006.do?artlSeq=5242749&brdId=Q006&code=1203&gSite=Q&id=cst00602",
        "checked": "2026-12-12",
        "scope": "제137회 3교시 1번 주제 대조 · CPU와 디스크 스케줄링"
      },
      "verification": "verified",
      "review": "2026-12-12 AI가 공식 PDF의 교시와 문항 번호·범위를 대조함. 사람의 독립 검토 전."
    }
  ],
  "questionRelations": [
    {
      "conceptId": "isolation-level",
      "paperId": "information-management-137-3-4",
      "reason": "문항이 트랜잭션 격리 수준과 그 수준에 따른 이상 현상을 직접 다룬다.",
      "verification": "verified",
      "review": "2026-11-01 AI 원문과 개념 대조; 독립 검토 전"
    },
    {
      "conceptId": "transformer",
      "paperId": "information-management-137-1-7",
      "reason": "두 구조 중 트랜스포머의 구성과 동작을 연습한다. MoE의 전문가 선택은 별도 학습이 필요하다.",
      "verification": "verified",
      "review": "2026-12-12 AI가 문항과 개념의 공통 범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "conceptId": "routing-domains",
      "paperId": "information-management-137-1-1",
      "reason": "자율 시스템을 기준으로 내부 경로 계산과 외부 경로 교환을 구분하고 OSPF와 BGP를 예로 든다.",
      "verification": "verified",
      "review": "2026-12-12 AI가 문제지와 해당 글의 학습 범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "conceptId": "binary-search-tree",
      "paperId": "information-management-137-1-12",
      "reason": "키 비교로 탐색할 부분 트리를 정하는 규칙과 한쪽으로 치우친 트리의 비용을 설명한다.",
      "verification": "verified",
      "review": "2026-12-12 AI가 문제지와 해당 글의 학습 범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "conceptId": "cache-write-policy",
      "paperId": "information-management-137-2-1",
      "reason": "즉시 쓰기와 지연 쓰기에서 반영 시점을 비교한다. 여러 코어 사이의 일관성은 별도 항목이다.",
      "verification": "verified",
      "review": "2026-12-12 AI가 문제지와 해당 글의 학습 범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "conceptId": "cache-coherence",
      "paperId": "information-management-137-2-1",
      "reason": "여러 캐시의 사본에서 같은 주소의 쓰기가 어떻게 보이는지 설명한다. 쓰기 정책도 함께 정리해야 한다.",
      "verification": "verified",
      "review": "2026-12-12 AI가 문제지와 해당 글의 학습 범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "conceptId": "equivalence-partitioning",
      "paperId": "information-management-137-2-5",
      "reason": "명세를 바탕으로 동등한 입력 그룹을 나눠 대표값을 고른다. 구조 기반 기법과 분류 트리는 추가로 공부해야 한다.",
      "verification": "verified",
      "review": "2026-12-12 AI가 문제지와 해당 글의 학습 범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "conceptId": "cpu-scheduling",
      "paperId": "information-management-137-3-1",
      "reason": "CPU 사용 순서에 따른 대기 시간과 반환 시간을 구분한다. 문항에서 요구한 SJF와 SRT의 비교는 추가 학습 범위다.",
      "verification": "verified",
      "review": "2026-12-12 AI가 문제지와 해당 글의 학습 범위를 대조함. 사람의 독립 검토 전."
    },
    {
      "conceptId": "disk-scheduling",
      "paperId": "information-management-137-3-1",
      "reason": "디스크의 요청 순서와 헤드 이동을 비교한다. CPU의 스케줄링과 구분해 설명한다.",
      "verification": "verified",
      "review": "2026-12-12 AI가 문제지와 해당 글의 학습 범위를 대조함. 사람의 독립 검토 전."
    }
  ]
}
---
공식 원문에서 대조한 범위와 개념 연결을 기록합니다. AI 대조 결과는 독립 검토 전입니다.
