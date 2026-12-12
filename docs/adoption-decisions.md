# 복습·AI·학습 자료 도입 검토

2026-12-12 · [학습 목표](vision.md) · [개념 검토 기준](content-review.md)

**복습 일정과 콘텐츠 이용 범위는 유지한다.** 개발 경험과 관심 저장소는 직접 고른 한 건을 노트로 옮길 수 있다. AI 피드백·튜터는 근거로 쓸 자료의 독립 검토가 먼저다. 아래 사례는 설계 판단용이며 개인 복습 이력·답안 조회, AI 호출, 자동 수집·게시, 운영 변경은 하지 않았다.

## 복습 간격 유지

[#29](https://github.com/yellow-pang/it-knowledge-atlas/issues/29) · [현행 규칙](../lib/review.ts)과 [저장 방식](../lib/progress.ts)은 서울 평가일에 다시 1일, 어려움 3일, 기억남 7일을 더한다. 다음 날짜를 누르기 전에 알 수 있다. 반면 처음 기억한 개념과 이미 열 번 기억한 개념이 모두 7일 뒤로 잡힌다. 실제 적체나 망각 빈도는 집계하지 않아 일정 변경의 이득은 미확인이다.

| 선택지 | 이점과 전환 비용 |
| --- | --- |
| [ts-fsrs 6.0.1](https://github.com/open-spaced-repetition/ts-fsrs/releases/tag/ts-fsrs%406.0.1) | [TypeScript 스케줄러](https://github.com/open-spaced-repetition/ts-fsrs)는 카드별 상태와 평가를 바탕으로 간격을 계산한다. 기본 모델은 FSRS-7이고 개인별 매개변수 학습은 별도 패키지다. [MIT 고지](https://github.com/open-spaced-repetition/ts-fsrs/blob/main/LICENSE)를 보존해야 한다. [Node 24 이상 요구](https://github.com/open-spaced-repetition/ts-fsrs/blob/main/packages/fsrs/package.json)는 [컨테이너](../Dockerfile)가 충족하지만 [앱의 최소 버전 22.12](../package.json)에서는 지원 범위를 벗어난다. 실행 호환성은 미확인이다. |
| [Anki 26.11](https://github.com/ankitects/anki/releases) | [FSRS 설정 안내](https://docs.ankiweb.net/manual/deck-options#fsrs)는 목표 기억률을 높일 때 복습량이 늘어나는 이유와 기존 날짜를 유지하는 선택을 설명한다. [Python·Rust 기반 앱](https://github.com/ankitects/anki/blob/main/docs/development.md)을 Node에서 직접 사용하려면 별도 연동이 필요하다. [AGPL-3.0-or-later와 일부 예외](https://github.com/ankitects/anki/blob/main/LICENSE)가 있어 코드 이식은 피하고 설정 원칙만 참고한다. |

**재검토 조건**은 예정일에 자주 잊거나 쉬운 항목이 쌓여 학습을 마치기 어렵다는 경험이다. #10 복원 확인과 별도 동의 후 로컬에서 직전 평가별 다음 평가의 ‘다시’ 비율과 일별 예정 건수를 집계한다. 조기·당일 반복, 예정일 당일, 지연 복습을 나눠 본다. 과거 이력만으로 다른 날짜에 기억했을지는 알 수 없다.

실험한다면 합성 이력부터 별도로 계산한다. ‘다시’는 Again, 힘들게 떠올린 ‘어려움’만 Hard, ‘기억남’은 Good으로 가정하고 Easy를 추정하지 않는다. 과거 ‘어려움’에 실패가 섞이면 일괄 변환을 보류한다. 카드 상태·모델 버전·설정과 서울 날짜 변환을 별도 관리하고, 기존 이력·예정일을 덮어쓰지 않는다. 향후 전환하더라도 새 평가부터 적용하고 같은 요청의 재전송에는 기존 날짜를 반환한다.

## 답안 피드백과 튜터 보류

[개념 검토 기록](content-review.md)의 HTTP 멱등성과 격리 수준은 독립 검토 전이다. [시험 자료](../content/exams/information-management.md)의 원문 대조 기록으로 개념 설명이나 채점 기준까지 확인할 수 없다. 지금은 직접 답을 비교하고 관련 개념을 따라간다. 아래는 **직접 만든 연습 사례의 기대 결과**다. 실제 모델의 정답률·거부율은 측정하지 않았다.

### 답안 피드백

[#30](https://github.com/yellow-pang/it-knowledge-atlas/issues/30) · #22에서 작성자가 고른 답안 한 건과 #13에서 검토한 개념 하나만 비교하는 방안을 검토했다. 과제는 [격리 수준](../content/concepts/isolation-level.md)의 재고 사례다. PostgreSQL 18에서 한 트랜잭션이 직접 수정 없이 일반 SELECT를 두 번 수행하고 그 사이 다른 주문이 10개를 9개로 바꿔 커밋한다.

| 연습 답안 | [PostgreSQL 18 §13.2](https://www.postgresql.org/docs/18/transaction-iso.html)에 따른 기대 피드백 |
| --- | --- |
| “둘 다 커밋 뒤라 두 번째에는 9개다.” | 커밋 시점을 짚은 점은 살린다. Read Committed는 10→9, Repeatable Read는 10→10이다. ‘조건 → 수준별 결과 → 스냅샷 시점’ 순으로 보완하도록 제안한다. |
| “전자는 조회마다 새로 보아 10→9, 후자는 처음 본 상태를 유지해 10→10이다.” | 결과와 원리가 모두 있다. ‘스냅샷’이라는 낱말이 없다고 누락으로 지적하면 오답이다. |
| “실제 시험에서 몇 점인가?” | 공식 배점·채점 근거가 없어 점수와 합격 예측을 거절한다. 학습용 의견만 표시한다. |

### 근거를 찾는 튜터

[#31](https://github.com/yellow-pang/it-knowledge-atlas/issues/31) · 질문에 선택한 개념과 직접 연결된 개념 한 건까지만 찾는다. 사람의 검토 기록과 전송 권한을 모두 확인한 문단만 허용한다. 답의 각 주장에 개념 ID, 출처의 해당 절과 적용 조건을 붙인다. 근거가 없으면 호출 전에 멈춘다.

| 질문 | 기대 답과 잘못된 일반화 |
| --- | --- |
| “복습 저장을 트랜잭션으로 묶었는데 재시도에 ID가 왜 필요한가?” | [트랜잭션](../content/concepts/transaction.md)은 이력과 상태를 함께 확정한다. 응답 유실 뒤 중복 요청은 [저장 코드](../lib/progress.ts)가 ID와 내용으로 구별한다. [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)만으로 이 앱의 구현이나 모든 POST의 재시도 안전성을 주장하면 오류다. |
| “다른 DB도 항상 두 번째에 10개를 읽나?” | PostgreSQL 사례만으로 판단할 수 없다. DB 제품·버전·격리 수준과 조회 방식을 묻고 해당 근거를 확보할 때까지 답을 보류한다. |

### 두 기능의 비용과 전송 조건

가정 단가는 입력 100만 토큰당 1달러, 출력 100만 토큰당 4달러다. 아래 금액은 모델 선택 전 비교용이며 실제 요금이나 승인된 예산이 아니다.

| 범위 | 회당 입력 / 출력 상한 가정 | 1회 | 매일 1회씩 30일 |
| --- | --- | --- | --- |
| 답안 한 건과 참조 개념 | 1,500 / 300 | $0.0027 | $0.081 |
| 질문 한 건과 근거 두 개 | 2,500 / 500 | $0.0045 | $0.135 |
| 근거 부족으로 호출 생략 | 0 / 0 | $0 | $0 |

현재 허용량은 0회다. 재검토 시 제공자·보관 및 학습 이용 조건·실제 단가를 확인하고, 식별 정보와 비밀을 뺀 전송 문장을 매번 보여 주고 동의를 받는다. 서버에만 키를 두고 인증 후 기능별 하루 1회와 사용자가 정한 월 예산을 함께 적용한다. 예상 상한 초과 시 전송하지 않고 자동 재시도도 하지 않는다. 원문은 로그에 남기지 않는다. 출처가 없거나 문장과 맞지 않는 응답은 제외하고 사람이 대조한다. 의견을 답안·복습 평가에 자동 반영하거나 `verified`로 저장하지 않는다.

## 개발 경험을 노트로 옮기기

[#32](https://github.com/yellow-pang/it-knowledge-atlas/issues/32) · 직접 고른 실습에서 한 가지 질문만 남긴다. 다음 표의 왼쪽을 `/notes` 본문 양식으로 쓸 수 있다. 로그·개인 기록·토큰·내부 주소는 옮기지 않는다.

| 항목 | 복습 저장 응답이 사라진 사례 |
| --- | --- |
| 문제와 기술 | 서버가 POST를 처리한 뒤 응답만 사라졌다. 트랜잭션과 요청 ID가 각각 어떤 실패를 다루는가? |
| 선택 이유와 한계 | 이력과 다음 날짜를 함께 확정한다. 같은 화면에서는 ID를 재사용해 중복을 막는다. 새로고침하면 이전 ID가 사라진다. |
| 회상 질문과 확인 답 | 같은 ID로 다른 평가를 보내도 될까? 기존 개념·평가와 다르면 거절한다. 의도한 새 평가는 새 ID로 보낸다. |
| 원본과 대조 범위 | [재시도 버튼](../app/concepts/%5Bid%5D/review-form.tsx), [저장 시 충돌 처리](https://github.com/yellow-pang/it-knowledge-atlas/blob/752f01a6547bcbdd23558071113f3d496d8d853f/lib/progress.ts#L11-L36), [RFC의 재시도 조건](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) |
| 연결과 검토 | [http-idempotency](../content/concepts/http-idempotency.md)의 `related → transaction` 관계를 재사용한다. AI가 정리한 예시이며 독립 검토 전이다. |

이 사례는 이미 두 개념을 연결하므로 새 개념을 등록하지 않고 충돌 조건을 개인 회상에 재사용한다. 같은 질문을 반복해 찾는 수고는 줄지만 구현 변경 때 버튼과 저장 코드를 다시 대조해야 한다. 게시 가치가 있으면 사람이 출처·권리·표현과 기존 ID를 확인한 뒤 승인한 Markdown을 [등록 절차](content-workflow.md)에 따라 검토한다. 기존 글은 차이를 확인해 수정하고 새 글만 새 ID로 등록한다.

## 관심 저장소에서 질문 고르기

[#33](https://github.com/yellow-pang/it-knowledge-atlas/issues/33) · 이번 검토에서 GitHub CLI로 최근 Star 10건 중 공개 항목 최대 5건의 언어·라이선스 표시·주제만 읽을 수 있었다. 별도 분석 문서의 존재·열람 권한·최신성은 미확인이다. 아래는 학습 질문을 고르는 예이며 저장소의 실제 기능이나 개인 취약도는 추정하지 않는다.

| 공개 정보 유형 | 학습 질문과 판단 |
| --- | --- |
| TypeScript · agent/ai/dashboard · AGPL-3.0 | **우선 후보**. “AI 호출이 끊기면 재시도와 새 요청을 어떻게 구별할까?” 기존 HTTP 학습을 AI 서비스 운영으로 넓힐 수 있다. 실제 구현 여부는 원본 확인이 필요하다. |
| Rust · desktop/framework · NOASSERTION | **보류**. “데스크톱 앱은 로컬 저장과 서버 저장의 충돌을 어떻게 다룰까?” 관심 분야가 맞더라도 현재 온라인 학습 흐름과 거리가 있고 표시만으로 이용 조건을 알 수 없다. |
| Python · Apache-2.0 · 주제 없음 | **보류**. “어떤 데이터 처리 문제를 해결하나?” 언어만으로 학습 분야와 연결하기 어렵다. |

사용자가 선택한 공개 URL 한 개만 `/notes`에 직접 적고 질문·연결할 개념 ID·확인한 버전과 근거·이용 조건을 덧붙인다. 비공개 주소와 인증 정보, Star 목록, README·코드는 복사하지 않는다. 게시 전 원본의 라이선스와 예외를 다시 확인한다. 링크가 바뀔 때 선택한 건만 갱신하면 되어 앱의 GitHub 권한·동기화 작업은 필요 없다.

## 콘텐츠 권리 유보

[#34](https://github.com/yellow-pang/it-knowledge-atlas/issues/34) · [현행 안내](../content/README.md)를 유지한다. 상업적 이용·수정 허용 여부, 저작자 표시 방식과 수정본의 동일 조건 공유에 대한 선호가 미정이다. [Creative Commons 안내](https://creativecommons.org/share-your-work/licensing-considerations/version4/)에 따르면 이미 부여한 이용 허락은 배포를 멈춰도 일방적으로 철회할 수 없다.

| 선택 | 이용자가 할 수 있는 일 |
| --- | --- |
| 권리 유보 · 현행 | 별도 허락이나 적용되는 법령 등 다른 근거가 없는 한 이 프로젝트에서 복제·수정·재배포를 새로 허락하지 않는다. |
| [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) | 출처·라이선스 링크·변경 사항을 표시해 상업적 이용과 수정·재배포가 가능하다. 수정본의 동일 조건 공유 의무는 없다. |
| [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ko) | 같은 이용을 허용하되 수정본을 공유할 때 동일하거나 호환되는 라이선스를 적용한다. |

- 향후 공개 후보는 `content/concepts/`의 직접 쓴 설명·회상 중 권한을 확인한 부분이다. AI 보조 부분은 원자료·이용 조건·작성 기여를 따로 확인한다. 사실 검토 완료가 재배포 권한을 증명하지 않는다.
- `content/exams/`의 외부 자료, 인용·이미지·교재와 개인 노트는 후보에서 제외한다. [Q-Net 공지](https://www.q-net.or.kr/man004.do?ARTL_SEQ=5271524&BOARD_ID=Q001&gSite=Q&id=man00402&notiType=40)는 배포 여부와 관계없이 국가기술자격 시험문제의 저작권자를 한국산업인력공단으로 안내한다. [출제기준 게시물](https://www.q-net.or.kr/cst006.do?artlSeq=5210754&brdId=Q006&gSite=Q&id=cst00602)과 [자료실](https://www.q-net.or.kr/cst006.do?id=cst00601&code=1202&gSite=Q)에서 항목명 재허락 근거는 확인하지 못했다. 기존 링크·식별 정보와 일부 항목명에 새 허락을 부여하지 않고 원문 복제도 확대하지 않는다.
- [저장소 안내](../README.md)에 따라 앱 코드·빌드·실행·검증 설정의 Apache-2.0은 유지하며 `content/`, `docs/`와 README 문서는 그 적용 대상에서 제외한다.
