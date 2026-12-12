# 학습 개념 작성과 검토 기준 초안

새 개념은 학습 중 설명하지 못한 내용이나 실제 업무에서 생긴 질문을 근거로 필요성을 먼저 확인한다. 한 개념을 짧게 읽은 뒤, 본문을 가리고 자기 말로 설명할 수 있는지 점검한다. 기존 개념을 고치거나 새 개념을 작성할 때 같은 기준을 쓴다. 파일 형식과 등록 절차는 [콘텐츠 관리 안내](content-workflow.md)를 따른다.

## 읽고 설명하는 데 필요한 내용

30초와 3분은 모바일에서 읽을 때의 목표 시간이다. 길이를 맞추려고 설명을 반복하거나 중요한 조건을 생략하지 않는다.

| 항목 | 작성 기준 | 검토 질문 |
| --- | --- | --- |
| 한 줄 정의 | 개념이 무엇이며 무엇을 다루는지 한 문장으로 적는다. | 이름을 처음 본 사람도 대상을 짚을 수 있는가? |
| 30초 요약 | 정의에 이어 이 개념이 필요한 이유나 핵심 동작을 짧게 설명한다. | 정의를 읽었을 때보다 무엇을 더 설명할 수 있는가? |
| 3분 설명 | 상황과 조건, 동작, 결과를 짧은 문단으로 잇는다. 일반 원칙과 특정 제품의 동작을 구분한다. | 질문에 필요한 설명을 본문에서 찾을 수 있는가? |
| 회상 질문과 확인 답 | 말로 답할 수 있는 과제를 제시한다. 확인 답에는 스스로 대조할 핵심어나 설명 목차를 담는다. | 질문이 요구한 각 항목을 답과 비교할 수 있는가? |

필요에 따라 본문을 보강한다.

- 원리는 결과만으로 이유를 설명하기 어려울 때 쓴다. 어떤 조건에서 어떤 동작을 거쳐 결과가 나오는지 연결한다.
- 비교는 혼동하기 쉬운 대상을 같은 조건과 기준으로 설명한다. 차이가 적용되는 범위를 함께 적는다.
- 사례는 실제 상황에 적용하는 연습이 필요할 때 쓴다. 질문이 본문과 다른 사례를 제시하면 배운 원리를 어떻게 옮겨 쓸지 확인 답에서 짚어 준다.

## 검토 순서와 근거

1. 정의와 요약을 읽고 본문에서 설명의 근거를 찾는다. 본문을 가리고 질문에 답한 뒤 확인 답과 비교한다. 빠진 조건이나 사례가 있으면 해당 문장을 검토 대상으로 남긴다.
2. 사실 검증 단계에서는 주장별로 원자료를 대조한다. `sources`에 실제로 확인한 출처명과 HTTPS 주소, 확인일(`checked`), 해당 버전과 확인 범위(`scope`)를 적는다. 미확인 범위는 구별한다.
3. 검토 기록에는 개념 ID, 검토자와 검토일, 대조한 문장과 출처의 해당 부분, 판단 근거와 남은 의문을 적는다. 개념 파일에 검토 기록 필드가 없으므로 아래 표처럼 날짜별로 이 문서에 남긴다.
4. AI 사용 여부와 작업 범위는 `aiAssistance`에 기록한다. 사실 검증 상태는 `verification`으로 관리한다. 초안은 `draft`, 사실 검토가 필요하면 `needs_review`로 둔다. [개념 검증기](../lib/concepts.ts)는 검토 기록을 지원할 때까지 `verified`를 허용하지 않는다.
5. 수정할 때 기존 ID와 관계를 보존하고 변경한 문장의 근거를 다시 확인한다. `npm run content:check`로 형식과 참조를 확인한 뒤 [검색 사례](discovery.md)에서 결과와 일치 필드가 달라졌는지 살핀다. 개인 진도와 복습 이력은 [학습 모델](learning-model.md)에 따라 유지한다.

## 2026-12-12 · 데이터베이스 개념 5건

AI(Codex)가 기존 초안의 정의·요약·본문·회상 과제를 고치고 아래 원자료와 대조했다. 모든 개념은 독립 검토 전인 `needs_review`다. 금액·수량·주문 상태는 설명을 위한 가정이며 회상 질문은 일반 연습이다.

| 개념 ID | 질문과 확인 답을 맞춘 근거 | 공식 문서에서 대조한 범위 |
| --- | --- | --- |
| [acid](../content/concepts/acid.md) | 주문 처리와 이체가 섞여 있어 이체로 통일했다. 출금만 확정되는 실패와 다른 거래에 미확정 출금이 보이는 현상을 구분했다. 잔액 하한은 별도로 정한 규칙이다. | PostgreSQL 18 [용어집](https://www.postgresql.org/docs/18/glossary.html)의 네 속성, [3.4](https://www.postgresql.org/docs/18/tutorial-transactions.html) 이체와 중간 상태, [5.5](https://www.postgresql.org/docs/18/ddl-constraints.html) 행 제약, [28.4](https://www.postgresql.org/docs/18/wal-async-commit.html) 비동기 커밋의 유실 가능성 |
| [transaction](../content/concepts/transaction.md) | 출금과 입금이 함께 성공하면 커밋하고 입금 실패 시 출금까지 롤백한다. 격리 수준은 이 질문의 답에서 뺐다. | PostgreSQL 18 [3.4](https://www.postgresql.org/docs/18/tutorial-transactions.html) 트랜잭션 경계와 [AWS의 외부 통지 실패 사례](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) |
| [isolation-level](../content/concepts/isolation-level.md) | ‘같은 값’을 ‘같은 행’으로 고쳤다. 다른 주문의 커밋 전후 두 조회가 10→9 또는 10→10인 이유를 스냅샷 시점으로 대조한다. | PostgreSQL 18 [13.2](https://www.postgresql.org/docs/18/transaction-iso.html) 표 13.1, 일반 SELECT의 두 격리 수준별 동작과 직렬화 실패 |
| [locking](../content/concepts/locking.md) | 한 행을 두고 한쪽이 기다리는 경우와 두 행을 하나씩 잠근 뒤 서로 기다리는 경우를 비교하고 잠금 순서로 예방하는 이유를 설명한다. | PostgreSQL 18 [13.3.2와 13.3.4](https://www.postgresql.org/docs/18/explicit-locking.html) 행 잠금과 교착 상태 |
| [mvcc](../content/concepts/mvcc.md) | 조회 도중 다른 거래가 커밋해도 시작 시점에 보인 ‘접수’를 읽는다. 쓰기끼리의 충돌은 본문에 따로 설명한다. | PostgreSQL 18 [13.1](https://www.postgresql.org/docs/18/mvcc-intro.html) 버전과 스냅샷, [13.2.1](https://www.postgresql.org/docs/18/transaction-iso.html) 기본 격리 수준의 일반 조회와 갱신 대기 |

다른 DBMS와 설정별 동작, 실제 동시 실행과 장애 복구, 스마트폰에서의 읽기 시간과 회상 효과는 확인하지 않았다. 다른 분야의 신규 개념은 구체적인 학습 필요가 확인될 때 같은 기준으로 검토한다.

## 2026-12-12 · 네트워크 개념 1건

AI(Codex)가 [복습 저장 응답을 유실시킨 로컬 실험](context/study-progress.md)에서 생긴 질문을 [http-idempotency](../content/concepts/http-idempotency.md)의 일반 회상 과제로 작성했다. 첫 저장은 성공했고, 재전송과 새 평가의 값이 모두 ‘기억남’일 때 이력이 각각 한 건과 두 건인 이유를 설명한다.

- [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)의 판단 기준은 서버에 의도한 효과다. [§9.3.3과 §9.3.4](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3)를 대조해 PUT의 응답이 달라지는 문서 저장 예와 POST의 중복 가능성을 구분했다.
- 앱 코드 `752f01a`에서 [평가 화면](../app/concepts/[id]/review-form.tsx)의 ID 재사용과 새 ID 발급, [저장 함수](../lib/progress.ts)의 중복 ID 처리와 기존 예정일 반환, [API](../app/api/reviews/route.ts)의 충돌 응답(409)을 대조했다. 이력과 일정을 함께 확정하는 것만으로는 재전송을 식별할 수 없어 트랜잭션을 관련 개념으로 연결했다.

독립 검토 전인 `needs_review`다. 실제 스마트폰에서 응답이 사라졌을 때 재전송과 새 평가를 구분해 설명할 수 있는지는 미확인이다.
