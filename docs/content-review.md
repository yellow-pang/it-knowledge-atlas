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

### PostgreSQL 16.11에서 재현한 사례

2026-12-12에 Codex가 일회용 DB의 두 연결로 합성 재고와 주문 상태를 다뤘다. 위 문서 대조는 PostgreSQL 18 기준이다. 이 결과는 실행한 조건에만 해당하고 사람의 독립 검토는 남아 있다.

| 개념 | 실행 조건과 관찰 |
| --- | --- |
| 트랜잭션·ACID | 두 행을 함께 수정하고 커밋했다. 다음 거래에서 첫 행 변경 뒤 둘째 행의 음수 금지 조건을 위반하고 전체를 롤백하니 첫 행은 직전 커밋의 값으로 돌아왔다. |
| 격리 수준 | 다른 연결이 첫 조회 뒤 재고를 10에서 9로 바꾸고 확정했다. 일반 조회를 두 번 한 연결에서 Read Committed는 10과 9, Repeatable Read는 10과 10이었다. |
| 잠금 | 같은 행을 수정할 때 두 번째 연결이 대기하다 첫 연결의 커밋 뒤 진행했다. 두 행을 반대 순서로 수정할 때 한 거래가 교착 상태 오류 `40P01`로 중단됐다. |
| MVCC | 조회가 시작된 뒤 다른 연결이 주문 상태를 바꾸고 확정하도록 실행 순서를 제어했다. 진행 중인 조회는 ‘접수’, 그 다음 조회는 ‘발송’을 읽었다. |

다른 DBMS와 설정별 동작, 실제 장애 복구, 스마트폰에서의 읽기 시간과 회상 효과는 확인하지 않았다. 다른 분야의 신규 개념은 구체적인 학습 필요가 확인될 때 같은 기준으로 검토한다.

## 2026-12-12 · 네트워크 개념 1건

AI(Codex)가 [복습 저장 응답을 유실시킨 로컬 실험](context/study-progress.md)에서 생긴 질문을 [http-idempotency](../content/concepts/http-idempotency.md)의 일반 회상 과제로 작성했다. 첫 저장은 성공했고, 재전송과 새 평가의 값이 모두 ‘기억남’일 때 이력이 각각 한 건과 두 건인 이유를 설명한다.

- [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)의 판단 기준은 서버에 의도한 효과다. [§9.3.3과 §9.3.4](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3)를 대조해 PUT의 응답이 달라지는 문서 저장 예와 POST의 중복 가능성을 구분했다.
- 앱 코드 `752f01a`에서 [평가 화면](../app/concepts/[id]/review-form.tsx)의 ID 재사용과 새 ID 발급, [저장 함수](../lib/progress.ts)의 중복 ID 처리와 기존 예정일 반환, [API](../app/api/reviews/route.ts)의 충돌 응답(409)을 대조했다. 이력과 일정을 함께 확정하는 것만으로는 재전송을 식별할 수 없어 트랜잭션을 관련 개념으로 연결했다.

독립 검토 전인 `needs_review`다. 실제 스마트폰에서 응답이 사라졌을 때 재전송과 새 평가를 구분해 설명할 수 있는지는 미확인이다.

## 2026-12-12 · 기초 학습 30편 추가

AI(Codex)가 [학습 순서](learning-paths.md)에 있는 신규 30편의 본문과 일반 회상 과제를 작성했다. 도서관과 독서 기록은 가상의 사례다. 개념별 원자료의 주소, 버전이나 절, 확인일과 대조 범위는 각 파일의 `sources`에 기록했다. 사람의 독립 검토 전이므로 `needs_review`를 유지한다. 기존 여섯 글 중 트랜잭션과 멱등성에만 선행 관계를 추가했다. 기존 질문과 답, 시험 연결은 유지했다.

| 신규 개념 ID | 대조한 근거와 판단 |
| --- | --- |
| `ordered-list`, `set`, `dictionary` | Python 3.14 [리스트](https://docs.python.org/3.14/tutorial/introduction.html)와 [자료구조](https://docs.python.org/3.14/tutorial/datastructures.html)에서 위치와 키를 구분했다. 같은 세 기록을 집합으로 바꾸면 횟수가 사라지고 딕셔너리에서 같은 키에 다시 대입하면 값이 교체된다. |
| `stack`, `queue` | NIST의 [스택](https://xlinux.nist.gov/dads/HTML/stack.html)과 [큐](https://xlinux.nist.gov/dads/HTML/queue.html)에서 넣고 꺼내는 위치를 대조했다. 인쇄 완료 시점은 꺼내는 순서로 단정하지 않았다. |
| `linear-search`, `sorting`, `binary-search` | Python의 [안정 정렬](https://docs.python.org/3.14/howto/sorting.html)과 NIST의 [순차 탐색](https://xlinux.nist.gov/dads/HTML/linearSearch.html)·[이진 탐색](https://xlinux.nist.gov/dads/HTML/binarySearch.html)을 대조했다. 순서가 깨지면 가운데 값만으로 한쪽을 제외할 근거가 사라진다. |
| `database-table`, `primary-key`, `foreign-key`, `check-constraint` | PostgreSQL 18 [관계형 모델](https://www.postgresql.org/docs/18/tutorial-concepts.html)과 [제약 조건](https://www.postgresql.org/docs/18/ddl-constraints.html)에서 한 행의 단위, 키의 유일성, 참조와 누락 금지를 구분했다. |
| `sql-select`, `sql-null`, `sql-order-limit`, `sql-changes` | PostgreSQL 18 자습서 2.4~2.5, 2.8~2.9와 [비교 연산](https://www.postgresql.org/docs/18/functions-comparison.html), [결과 제한](https://www.postgresql.org/docs/18/queries-limit.html)을 대조했다. 미정인 행은 WHERE를 통과하지 않으며 동점일 때는 추가 기준이 필요하다. |
| `sql-join`, `sql-aggregate` | [왼쪽 외부 조인](https://www.postgresql.org/docs/18/tutorial-join.html)에서 남겨 둔 행이 [집계 대상](https://www.postgresql.org/docs/18/functions-aggregate.html)에 따라 1건 또는 0건이 되는 조건을 명시했다. |
| `database-index`, `query-plan` | [인덱스 유지 비용](https://www.postgresql.org/docs/18/indexes-intro.html)과 [실행 계획](https://www.postgresql.org/docs/18/using-explain.html)에서 예상 출력 행과 실제 실행을 구분했다. |
| `client-server`, `web-url`, `ip-address`, `dns` | RFC 9110 §3.3, [3986 §3](https://www.rfc-editor.org/rfc/rfc3986.html#section-3), [791](https://www.rfc-editor.org/rfc/rfc791.html), [1034](https://www.rfc-editor.org/rfc/rfc1034.html)의 역할·주소 구성·경로 선택·TTL을 대조했다. 이름 조회와 HTTP 요청을 분리했다. |
| `tcp`, `udp` | [RFC 9293](https://www.rfc-editor.org/rfc/rfc9293.html)과 [RFC 768](https://www.rfc-editor.org/rfc/rfc768.html)에서 순서, 재전송과 메시지 경계를 비교했다. 측정 순번을 이용한 처리는 응용 프로그램의 선택이다. |
| `http-message`, `http-method`, `http-status`, `http-cache` | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) §6·9·13·15와 [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html) §4·5를 대조했다. 응답 유실과 503을 구분하고, 저장 금지와 재검증을 구분했다. |

**실습 대조** · PostgreSQL 16.11 일회용 DB에서 합성 도서·회원·대출 표를 사용했다. 기본 키 중복, 음수 가격, 없는 회원 참조와 회원 번호 누락을 각각 거절했다. 가격 CHECK만 두면 NULL이 들어갔다. 최저가 동점에서 번호 내림차순은 12번을 선택했고 11번의 가격만 고치면 12번 가격이 유지됐다. 내부 조인은 두 행, 왼쪽 조인은 세 행이었다. 대출이 없는 8번의 COUNT(*)와 COUNT(loan_id)는 각각 1과 0이었다. 다섯 행의 책 표에서 제목 인덱스를 만든 뒤 순차 스캔을 선택했고 예상 한 행과 실제 두 행을 확인했다. 다른 데이터 분포의 계획이나 성능은 일반화하지 않는다.

네트워크 예시의 패킷 손실과 캐시 동작은 표준 문서로 대조했다. 실제 망 실험, 실기기에서 한 편을 읽는 시간과 장기 회상 효과는 미확인이다.

## 2026-12-12 · 36편에서 100편으로 확장

AI가 [제작 계획](plans/content-expansion.md)에 따라 원고 작성과 출처 대조를 나눠 진행했다. 다른 에이전트가 본문을 가렸을 때도 답할 수 있는지, 같은 용어와 수치가 본문·표·확인 답에서 일치하는지 검토했다. 64편을 여덟 편씩 미리보기와 등록을 거쳐 합쳤다. 100편에는 출처 234건이 있으며 중복 주소를 제외하면 174개다. 출처와 대조한 범위는 각 파일의 `sources`에서 확인한다. 모두 사람의 독립 검토를 기다리는 `needs_review` 상태다.

### 등록 순서와 확인 사례

| 등록 후 누적 | 시작할 글 | 학습자가 확인할 수 있는 결과와 전제 |
| ---: | --- | --- |
| 44 | [UTF-8](../content/concepts/utf-8.md) · [토큰화](../content/concepts/tokenization.md) | ‘A가’는 41 EA B0 80으로 4바이트다. ‘도서관에’는 가상의 두 어휘 목록에서 각각 2토큰과 3토큰이다. 문자 수와 토큰 수를 구분했다. |
| 52 | [프로그램과 프로세스](../content/concepts/process.md) · [임베딩](../content/concepts/embedding.md) | 같은 프로그램을 두 번 실행하는 경우와 같은 입력 번호로 같은 표를 두 번 읽는 경우를 구분한다. 임베딩 표 조회 예시는 문맥을 반영하기 전이다. |
| 60 | [가상 메모리](../content/concepts/virtual-memory.md) | 계산을 위한 가상 설정에서 100바이트짜리 페이지의 시작점에서 20바이트 이동하면 시작 주소 500과 900에서 각각 520과 920이 된다. |
| 68 | [메타모픽 테스트](../content/concepts/metamorphic-testing.md) | 모든 길이를 두 배로 한 그래프에서 12와 23은 기대 관계를 위반한다. 12와 24라는 두 결과만으로 최단 거리의 정확성을 증명할 수 없다. |
| 76 | [해시 충돌](../content/concepts/hash-collision.md) | 12, 17, 22를 5로 나눈 나머지는 모두 2다. 키 12를 갱신해도 17은 남고 22는 같은 칸의 목록 끝까지 확인해야 없다고 판단한다. |
| 84 | [검색 결과 평가](../content/concepts/search-evaluation.md) | 상위 세 건 중 관련 문서가 두 건이고 전체 관련 문서가 네 건이면 정밀도는 2/3, 재현율은 2/4다. 세 건끼리 순서만 바꾸면 두 값은 같다. |
| 92 | [메트릭](../content/concepts/metrics.md)과 [로그](../content/concepts/logs.md) | 재시작이 없을 때 100건 중 95건이 0.5초 이내여서 초과율은 5%다. 개별 요청 A의 연결 대기는 1.1초에서 0.1초를 빼고 계산한다. |
| 100 | [모델 카드](../content/concepts/model-card.md)와 [평가](../content/concepts/model-evaluation.md) | 입력 93만과 출력 2만의 합계가 문맥 창에 들어가도 별도 입력 한도가 92만 2천이면 8천을 초과한다. 모델별 사양은 문서 확인일 기준이다. 유료 API를 호출하거나 모델 성능을 실측하지 않았다. |

### 기존 6편의 문장 대조

| 글 | 처음 읽었을 때 생기는 문제 | 반영한 내용 |
| --- | --- | --- |
| [이진 탐색](../content/concepts/binary-search.md) | ‘11을 찾았다면’은 성공한 것처럼 읽힌다. | 8 → 12 → 10 순으로 비교해 남은 범위가 비는 시점을 설명했다. |
| [조인](../content/concepts/sql-join.md) | 두 회원의 대출 기록만으로 전체 결과 행 수를 단정하기 어렵다. | ‘회원은 7번과 8번 두 명뿐입니다’와 연결 조건을 질문에 넣었다. |
| [집계](../content/concepts/sql-aggregate.md) | ‘대출이 없는 회원’에서 그룹의 단위와 대출 번호의 누락 가능성이 빠졌다. | 회원별 그룹과 실제 대출 번호의 NULL 금지 조건을 제시했다. |
| [잠금](../content/concepts/locking.md) | ‘반대 순서로 수정’해도 첫 주문이 먼저 끝나면 교착이 생기지 않는다. | A와 B를 각각 잠근 뒤 서로 상대 행을 요청하는 시점을 명시했다. |
| [외래 키](../content/concepts/foreign-key.md) | 참조하는 값과 무결성의 관계를 찾기 어려웠다. | 참조 무결성과 참조 값의 필수 여부를 구분했다. |
| [HTTP 멱등성](../content/concepts/http-idempotency.md) | 재전송이 필요한 상황을 일상어로 찾기 어려웠다. | 응답이 끊긴 사례와 ‘다시 보내도 될까’라는 별칭을 넣었다. 앱은 이 표현을 등록된 별칭으로 찾는다. |

### 공개 자료의 적용 범위

[제140회 공개 풀이](https://toimsu.com/blog/information/qnet-140-information-management-exam-solutions)에서 어휘 검색과 벡터 검색의 비교 관점을 참고했다. 출제 위치는 [공식 첨부 문제지](exam-topics.md), 결합 원리는 [Elastic 문서](https://www.elastic.co/docs/solutions/search/hybrid-search)와 대조했다. [의미 검색](../content/concepts/semantic-search.md)에는 오류 코드와 상황 설명으로 같은 글을 찾는 예시를 새로 썼다. 기출 전문과 타인의 해설·코드를 옮기지 않았다. 시험의 `verified`는 해당 출처 및 연결 범위의 대조 기록이며 예시 답에 대한 공식 채점 결과를 뜻하지 않는다.

GitHub Star에서 골라 본 24개 프로젝트 중 TheAlgorithms/Java, HypoPG, Jest, NGINX, Prometheus, Loki, Elasticsearch, Transformers, RAGFlow, llama.cpp, vLLM, MCP servers는 개념별 구현·도구 문서 대조에 사용했다. 다음 자료에서는 예제를 추가하거나 적용 한계를 확인했다.

- [PyTorch의 Embedding](../content/concepts/embedding.md), [OpenVINO의 이미지 분류](../content/concepts/training-and-inference.md), [Terragrunt의 입력 설정](../content/concepts/software-configuration-management.md)은 코드와 설정을 읽는 예시다. 장비별 성능과 실제 배포는 확인하지 않았다.
- [ByteByteGo의 비교](https://bytebytego.com/guides/reverse-proxy-vs-api-gateway-vs-load-balancer/)와 [공개 시스템 설계 노트](https://github.com/liquidslr/system-design-notes/tree/main/20.%20Metrics%20Monitoring%20and%20Alerting%20System)에서 질문을 골랐다. [NGINX의 중계와 부하 분산](../content/concepts/reverse-proxy.md), [Prometheus의 경보 대기 조건](../content/concepts/metrics.md)은 공식 문서로 확인했다.
- [mlabonne/llm-course의 양자화 자료](https://mlabonne.github.io/blog/posts/Introduction_to_Weight_Quantization.html)에서 절댓값 최댓값이 3.2이면 0.1을 4로 바꾸고 4 × 3.2 ÷ 127 ≈ 0.100787로 복원한다. 절대 오차는 약 0.000787이다. 글의 0.008을 절대 오차로 옮기지 않았다. [양자화](../content/concepts/quantization.md)에는 두 값이 같은 번호가 되는 4비트 예시를 썼다.
- [AlaSQL의 배열 집계](https://github.com/AlaSQL/alasql#array-of-objects), [Spec Kit의 요구사항과 구현 계획](https://github.com/github/spec-kit#spec-driven-development), [Chrome DevTools MCP의 성능 추적](https://github.com/ChromeDevTools/chrome-devtools-mcp#your-first-prompt)은 확장 실습 후보다. 특정 도구의 문법이나 실행 결과를 다른 환경까지 일반화하지 않았다.
- [ggml의 계산 그래프](https://github.com/ggml-org/ggml/blob/master/examples/simple/simple-ctx.cpp#L45-L64), [SkillEvaluator의 대조 실험](https://docs.nvidia.com/skills/skillevaluator/tier3-live-evaluation), [Supermemory의 검색 모드](https://github.com/supermemoryai/supermemory#search-modes)는 후속 주제다. 서로 다른 입력으로 나온 예시 결과를 품질 순위에 쓰지 않는다.

## 2026-12-12 · 100편에서 200편으로 확장

AI가 분야별 원자료를 대조하고 새 원고를 작성했다. 다른 에이전트가 원리·사례와 회상 질문을 비교해 빠진 조건과 계산을 검토했다. 묶음별로 미리보기와 적용을 거쳤으며 누적 130, 160, 180, 200편에서 콘텐츠 검사를 통과했다. 200편 모두 사람의 독립 검토 전이다. 확인한 원자료의 절과 범위는 각 글에 적었다.

| 등록한 글 | 확인한 내용과 문장 수정 |
| --- | --- |
| 컴퓨터 구조·운영체제 20편, 자료구조 10편 | [CPU 캐시](../content/concepts/cpu-cache.md)는 첫 접근 2ns에 실패할 때만 추가되는 20ns를 구분해 80% 적중 시 평균 6ns로 확인했다. [그래프](../content/concepts/graph.md)는 고립된 점이 있을 수 있어 ‘정점은 몇 개’에서 ‘두 간선에 등장하는 서로 다른 정점은 몇 개’로 바꿨다. 선행 예시도 앱의 순차 탐색·정렬 → 이진 탐색 관계와 맞췄다. |
| 데이터베이스 10편, 데이터·AI 20편 | SQLite 메모리 DB에서 EXISTS, 일반 뷰, 윈도 집계, WITH와 집합 연산 예시를 확인했다. [구체화 뷰](../content/concepts/materialized-view.md)는 PostgreSQL 문서만 대조했다. [경사 하강법](../content/concepts/gradient-descent.md)은 이 예제에서만 w가 예측값 그 자체임을 밝혔다. [DPO](../content/concepts/direct-preference-optimization.md)는 비교할 두 출력이 서로 다른 질문을 작성하는 사례라서 ‘질문이 다르다’를 ‘입력 지시가 달랐다’로 구체화했다. |
| 네트워크 10편, 정보보안 10편 | [TCP 연결](../content/concepts/tcp-connection.md)의 두 연결에 같은 노트북이라는 조건만 있으면 주소가 달라질 수도 있어 양쪽 IP 주소를 명시했다. [라우팅 테이블](../content/concepts/routing-table.md)의 160과 16이 서로 다른 길이의 접두사에 일치하는 예제와 리눅스 문서의 트라이 탐색을 대조했다. [웹 세션](../content/concepts/web-session.md)은 로그인 상태와 별도로 보관하는 기록을 구분했다. |
| 소프트웨어 공학·아키텍처 20편 | [ATAM](../content/concepts/atam.md)은 모든 설계 선택을 민감점으로 해석하지 않도록 목표 달성 여부를 좌우하는 요소로 범위를 좁혔다. [종단 간 테스트](../content/concepts/end-to-end-testing.md)는 실제로 시험하는 범위에 맞춰 새 세션에서 복습 예정일을 다시 볼 수 있는지로 목표를 한정했다. |

[제137~140회 문제지](exam-topics.md)를 다시 열고 새로 연결한 12문항과 기존 제139회 4교시 4번의 추가 개념을 대조했다. 제140회 1교시 5번은 품질 특성의 일부 사례만 다룬다. 특정 판본을 문항이 지정했다고 가정하지 않았다. 소프트웨어 품질의 전체 분류와 각 기출의 모범 답안은 검증 범위에 포함하지 않았다.

## 2026-12-12 · 200편에서 300편으로 확장

세 명의 AI 작성자가 클라우드·분산 시스템, LLM·검색·에이전트, IT 전략·관리를 25편씩 작성했다. 도구 25편은 개발 9편, 테스트 8편, 운영 8편으로 나눴다. 다른 작성자가 각각 회상 문제의 조건, 본문, 비교표와 답을 대조했다. [질문 목차](learning-paths.md)에는 도구를 소프트웨어 공학과 인프라·운영 분야에 배치했다. 각 묶음을 미리보기로 확인하고 등록한 뒤 225·250·275·300편에서 콘텐츠 검사를 통과했다.

새 글 100편은 서로 다른 출처 주소 117개를 144회 인용하며 19편에 비교표가 있다. GitHub Star로 찾은 공개 구현과 개발 도구에서 사례를 골랐고, 기술 설명에 사용한 근거와 적용 범위는 각 원고에 기록했다. 모델·도구의 인기도나 순위를 주장하지 않는다. 기출과 관련 있어 보이더라도 문제지와의 직접 연결은 추가하지 않았다. 전부 사람의 독립 검토 전인 `needs_review`로 뒀다.

| 검토한 글 | 초안에서 혼동할 수 있던 부분 | 수정한 이유 |
| --- | --- | --- |
| [고가용성](../content/concepts/high-availability.md) | 중단 중 들어온 요청은 2초 안에 처리하지 못한다 | 1분 중단 직후의 요청으로 좁혔다. 복구 직전에 도착한 요청까지 같은 지연을 겪지는 않는다. |
| [접두부 캐싱](../content/concepts/prefix-caching.md) | 네 토큰씩 꽉 찬 블록만 재사용한다 | 처음부터 연속으로 일치해야 한다는 조건을 넣었다. 12번째 토큰이 다르면 11개가 같아도 완전한 블록은 두 개다. |
| [진행 중 작업 수 제한](../content/concepts/work-in-progress-limit.md) | 새 작업을 받을 수 있을까 | 구현을 시작할 수 있는지 묻는다. 접수만 하고 미착수로 둘 수도 있기 때문이다. |
| [Jest 모의 함수](../content/concepts/jest-mock-function.md) | 인수 7이 두 번 남았다 | 호출 기록을 `[[7], [7]]`로 제시했다. 한 번 호출할 때 두 인수를 준 경우와 구별한다. |
| [벡터 검색 필터](../content/concepts/vector-search-filter.md) | 가까운 세 편에서 작년 글을 뺀다 | ‘올해 글만 남기기’로 바로잡았다. 재작년 글을 남기면 비교 조건이 달라진다. |

- [Kubernetes의 HPA 산식](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/)에서 목표 수와 늘릴 수를 구분했다. 네 파드가 각각 초당 평균 75건을 처리하고 목표가 50건이면 단순 비율로 전체 여섯 개, 추가 두 개다. [Qwen3.5 모델 카드](https://huggingface.co/Qwen/Qwen3.5-35B-A3B)에서 전체와 활성 매개변수 수를 구분하고 전체 가중치를 2바이트씩 저장하는 예를 계산했다.
- [칸반 가이드](https://kanbanguides.org/english/)와 [LangGraph 중단·재개](https://docs.langchain.com/oss/python/langgraph/interrupts)를 대조하고 분야가 다른 동음이의어를 구분하도록 검색 별칭을 ‘Kanban Throughput’, ‘LangGraph interrupt’로 구체화했다.
- 로컬에서 [ripgrep](../content/concepts/ripgrep.md)과 [jq](../content/concepts/jq-json-filter.md) 회상 예제를 실행했다. 격리한 PostgreSQL에서 [복합 고유 제약](../content/concepts/testcontainers-database.md)의 중복 한 건이 거절되고 두 행이 남는지 확인했다. 개별 도구 전체를 설치하거나 모델 추론과 실제 클라우드 배포를 한 것은 아니다.

## 2026-12-12 · 300편에서 365편으로 확장

세 AI 작성자가 21편, 22편, 22편을 나눠 쓰고 서로 다른 묶음의 정의·예시·회상 문답을 대조했다. 신규 65편에는 비교표 14개와 출처 91건이 있다. 중복 URL을 제외하면 75개다. 검토 중 발견한 조건과 계산 범위를 수정했다. 학습 경험을 검토한 다른 에이전트가 두 통계 문구를 다시 읽었다. 사람의 독립 검토를 기다리는 365편 모두 `needs_review`로 두었다.

- [기출 색인](exam-topics.md)의 18문항에서 공부할 개념 35편을 골랐다. 예를 들어 제138회 4교시 4번은 [패리티 비트](../content/concepts/parity-bit.md)로 손상을 알아내는 경우부터 [Go-Back-N](../content/concepts/go-back-n.md)으로 여러 프레임을 다시 보내는 경우까지 나눠 읽는다. 공식 연습 과제 25문항의 범위는 유지했다.
- 실무 15편은 인덱스와 실행 계획, 연결 풀, Elasticsearch 검색, Prometheus 지표를 다룬다. 기초 15편은 수 표현과 정렬 4편, 이더넷과 IP 5편, SQL과 조인 6편이다. [학습 순서](learning-paths.md)에 23개 질문을 추가했다.

| 대조한 글 | 초안에서 혼동할 수 있던 부분 | 수정한 내용과 확인 근거 |
| --- | --- | --- |
| [집계별 FILTER](../content/concepts/sql-aggregate-filter.md) | WHERE로 취소 건만 남긴 다음 전체가 네 건 이상인 지점을 묻는다. | WHERE를 빼고 취소 건수에만 FILTER를 붙인다. [PostgreSQL 집계 문서](https://www.postgresql.org/docs/18/tutorial-agg.html)와 대조하고 PostgreSQL 16.11에서 HAVING을 적용해 전체 5건, 취소 2건인 A관만 남는 것을 확인했다. |
| [검색 조건과 점수](../content/concepts/elasticsearch-filter-context.md) | 발행 여부만 검사해도 제목의 점수가 계산되는 것으로 읽힌다. | [검색과 필터 문맥](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-filter-context)에 따라 제목은 must에서 평가하고 발행 여부는 filter에서 검사한다고 명시했다. |
| [지표의 시계열 수](../content/concepts/prometheus-cardinality.md) | 예약 완료 수에 실패도 포함했다. | 성공과 실패를 모두 세므로 예약 처리 시도 수로 고쳤다. 지점 3개와 결과 2개의 모든 조합이 관측되고 다른 레이블이 같으면 6개다. |
| [UML 상태 기계](../content/concepts/uml-state-machine.md) | 대출을 시작하면서 반납일을 기록한다. | 실제 반납일과 구분해 반납 예정일을 기록한다고 썼다. 결제 예시도 마감 시각과 알림 도착 순서를 명시했다. |
| [가변 길이 서브넷 마스크](../content/concepts/variable-length-subnet-mask.md) | 큰 곳부터 배치하라는 조건만으로 시작 주소를 하나로 정했다. | 192.0.2.0부터 순서대로 배치한다는 조건을 붙였다. |
| [중심극한정리](../content/concepts/central-limit-theorem.md) | 여러 번 평균을 구하는 것만으로 분포가 달라지는 듯하다. | [표본평균의 분포](https://www.probabilitycourse.com/chapter7/7_1_2_central_limit_theorem.php)를 설명할 때 한 묶음 안의 관측 수를 늘린다는 조건을 강조했다. |

## 2026-12-12 · 365편에서 416편으로 확장

[자격별 근거와 Star에서 고른 공개 구현](plans/applied-learning.md)을 먼저 정리했다. 프로그래밍 기초 12편, 데이터베이스 12편, 정보보안 12편과 웹 개발 15편을 나눠 썼다. 새 글의 출처 표시는 75건이며 서로 다른 URL은 49개다. 비교표 14개를 추가했다. AI 작성자와 다른 AI 검토자가 각 묶음의 정의·예시·회상 문답을 대조했다. 51편 모두 사람의 독립 검토 전이므로 `needs_review`를 유지한다. 시험 과목과 일반 학습 태그의 관계는 편집 판단이며 기출로 등록하지 않았다.

| 원고 | 대조한 조건과 수정 이유 | 확인 범위 |
| --- | --- | --- |
| [클래스와 인스턴스](../content/concepts/class-instance.md) | 인스턴스별 계수기에서 공용 목록을 묻는 답으로 넘어가기 전에 클래스 속성과 인스턴스 속성을 구별했다. | Python 3.9.6에서 프로그래밍 12편의 주요 예시와 회상 결과 대조 |
| [후보 키](../content/concepts/candidate-key.md) | 지점 안에서만 유일한 회원 번호와 학원 전체에서 유일한 카드 번호를 구별했다. 송장 번호도 어느 범위에서 중복되지 않는지 명시했다. | 격리한 PostgreSQL 16.11에서 키 조합, NULL 고유성, 외래 키 삭제 동작, 저장점과 UPSERT 확인. 시점 복구는 문서 대조만 수행 |
| [무결성](../content/concepts/data-integrity.md) | 87점이 78점으로 바뀐 원인을 정정 전 점수 열을 잘못 가져온 경우로 구체화했다. | [가용성](../content/concepts/information-availability.md)의 장애 시각도 명시했다. 암호 예시는 임시 키로 서명 전후의 문구 변경과 대칭키·공개키를 함께 쓴 복호화를 확인했다. |
| [응답 모델](../content/concepts/api-response-model.md) | 공지 한 건에서 여분의 필드와 필수 값 누락을 비교하도록 대상을 좁혔다. | FastAPI 0.128.8에서 경로·쿼리 변환, 필수 본문 누락, 응답 필드 제외 및 검증 실패 확인. Zod 4.6.7에서 숫자, 생략과 null, 미등록 키 정책을 대조 |
| [필드 번호](../content/concepts/protobuf-field-number.md) | 과거에 저장한 메시지를 새 코드로 읽는 방향으로 질문을 통일했다. | Python protobuf 6.33.6에서 이름 변경, 0과 생략, 번호 재사용 시 의미 변화를 확인했다. 번호 예약은 언어 안내서와 대조했다. |
| [스트림 연결](../content/concepts/stream-pipeline.md) | 완료를 나타내는 Promise의 이행과 거부를 구분했다. | Node.js 24.20.0에서 한글 분할, 배압 뒤 재개, 세 번째 조각 변환 실패를 확인했다. Svelte 5.60.2와 WebKit에서 [목록 키](../content/concepts/keyed-list.md)에 따라 남는 메모를 비교했다. |

## 2026-12-12 · 416편에서 1,000편으로 확장

[학습 목차](learning-paths.md)에 181개 질문과 584편을 추가했다. 새 글의 출처 표시 631건은 서로 다른 URL 485개를 가리킨다. 비교표를 47개 더해 총 140개가 됐다. 각 글에 인용한 범위를 적고 설명과 예시는 직접 구성했다. 기출 문항과 일반 연습을 구분해 공식 기출 수는 25문항으로 유지했다.

작성은 네 갈래로 나눴고, 각 갈래에서 네 번씩 등록했다. 묶음마다 미리보기로 중복과 선행 참조를 점검하고 전체 교재와 합쳐 확인했다. 1,000편의 제목, 정의, 요약, 본문, 회상 질문을 각각 비교해 공백과 대소문자를 제외한 완전 일치가 없는지 검사했다. 의미가 비슷한 주제와 문답은 표본을 골라 다른 작성자가 대조했다. 이 검토는 AI 교차 검토다. 사람의 독립 검토가 남아 전부 `needs_review`로 유지했다.

| 작업 범위 | 예시 실행과 근거 대조 | 교정 사례 |
| --- | --- | --- |
| 프로그래밍·알고리즘 144편 | Python, Node.js, OpenJDK 17로 언어 예시를 시험하고 정렬·그래프·정수 연산 등의 결과를 계산했다. | [기본 인수](../content/concepts/py-default-argument.md)에서 함수 정의 시점과 호출 시점의 값을 구별했다. [여러 프로미스의 개별 결과](../content/concepts/js-promise-all-settled.md)는 프로미스 기초를 먼저 읽도록 했다. |
| DB·데이터 엔지니어링·기계학습 144편 | PGlite에서 SQL 예시를 실행했다. pandas, NumPy·SciPy, Matplotlib, SQLite·DuckDB, scikit-learn으로 입력과 결과를 대조했다. 동시 잠금과 인덱스 성능은 문서에서 조건만 확인했다. | [직전 행](../content/concepts/sql-lag.md)에서 입금 전 잔액을 찾을 때 출금을 먼저 제외하면 결과가 달라진다. 모든 거래에서 계산한 뒤 바깥 조회에서 입금만 고른다. [공분산](../content/concepts/sample-covariance.md)의 편차 기준은 관측 기간의 표본평균으로 명시했다. |
| 시스템·네트워크·인프라·보안 144편 | 임시 파일과 파이프 예시를 재현하고 주소·바이트·시간 계산을 검산했다. 리눅스 고유 동작, 클러스터 운영, 보안 관리 절차는 문서와 대조했다. | [파드 등급](../content/concepts/kubernetes-pod-qos.md)의 예시는 컨테이너별 자원 설정을 가정한다. [Job](../content/concepts/kubernetes-job.md)의 병렬도는 동시 실행 목표이며 처리 횟수의 보장과 구별했다. |
| 웹·개발 도구·설계·관리 152편 | WebKit으로 양식·레이아웃·탐색 기록을 확인했다. 임시 Git 저장소, npm 버전 조건, Jest 예제 6개와 Playwright의 응답·새 창 처리도 검증했다. 설계 패턴과 스크럼은 문서 및 사례 대조가 중심이다. | [그리드 간격](../content/concepts/grid-gap.md)은 열 너비를 구한 뒤 반대로 바깥 여백까지 포함한 전체 너비를 계산하도록 바꿨다. [스프린트 목표](../content/concepts/sprint-goal.md)의 별칭이던 [스프린트 백로그](../content/concepts/sprint-backlog.md)를 별도 개념으로 구분했다. |

[자격별 실습](plans/applied-learning.md)에서 기존 Star 프로젝트 다섯 개를 확장한 과제를 찾을 수 있다. 584편은 기존 교재의 빈 부분과 공식 문서, 공개 구현에서 가져온 학습 주제를 함께 다뤘다. 전체를 Star 목록에서 뽑거나 자격별 공식 출제 범위로 분류한 것은 아니다.

## 2026-12-12 · 모델과 공개 프로젝트 30편

[열 가지 질문과 프로젝트별 글](plans/applied-learning.md#모델과-도구로-연습하기)에 각 개념 파일을 연결했다. 각 글의 `sources`에 확인한 문서와 범위를 적었다. AI가 원고를 작성하고 공개 자료와 대조했으며 사람의 독립 검토 전까지 `needs_review`를 유지한다. 앱에서 자료를 읽는 동작과 외부 도구 자체의 실행은 구분한다.

| 검토한 글 | 확인한 조건과 남은 한계 |
| --- | --- |
| 모델 카드·추론 6편 | [Qwen4](../content/concepts/qwen4-components.md)의 활성 3B는 35B에 포함한다. 별도 임베딩과 MTP를 더한 표기 합계는 57B다. [vLLM](../content/concepts/vllm-stream-latency.md)의 TPOT는 첫 출력을 제외해 분모가 출력 수보다 하나 작다. 실제 장비 성능은 재지 않았다. |
| 시계열·지식 그래프 6편 | [TimesFM](../content/concepts/timesfm-horizon.md)의 미래 단계 수와 [분위수 구간](../content/concepts/timesfm-quantiles.md)을 구별했다. [JSON Canvas](../content/concepts/json-canvas-edge.md)의 연결 방향은 ID로 기록하며 선행의 의미는 실습에서 정한 규칙이다. |
| 소프트웨어 공학 12편 | [Codex](../content/concepts/codex-agents-md.md)의 폴더별 탐색, [Claude Code](../content/concepts/claude-skill-invocation.md)의 스킬 호출 설정, [uv](../content/concepts/uv-environment-sync.md)의 기본 동기화 범위를 문서와 대조했다. [Graphify](../content/concepts/graphify-evidence.md)의 추론된 연결은 실제 호출 기록과 구분한다. |
| 데이터 자동화·웹 개발 6편 | [n8n](../content/concepts/n8n-merge-fields.md)의 두 입력에 서로 다른 ID 필드명을 줘 위치 결합 시 덮어쓰지 않도록 했다. [지도 타일](../content/concepts/worker-tiles.md)은 경계 정렬 조건에서 여섯 장 중 오른쪽 한 칸 이동 시 두 장이 새로 필요하다. 예시 프레임 간격은 목표치다. |

새 글에 연결된 모델과 프로젝트를 설치하거나 벤치마크하지 않았다. 기술 문서가 바뀌면 모델 카드와 도구 설정의 확인일, 적용 범위를 함께 갱신한다.
