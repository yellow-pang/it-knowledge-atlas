# 기초부터 시작하는 IT 학습 순서

처음이라면 **[리스트와 위치 번호](../content/concepts/ordered-list.md)** 를 읽고 본문을 가린 채 “맨 앞에 책을 한 권 넣으면 마지막 책의 위치 번호는 어떻게 바뀔까?”를 설명해 보세요. 이미 코드를 읽을 수 있다면 아래에서 궁금한 질문으로 바로 시작해도 됩니다.

- **자격 공부와 개발을 함께** 하려면 [자격별 추천 순서와 Star 프로젝트 실습](plans/applied-learning.md)을 참고하세요. 앱에서 ‘정보처리기사 학습’, ‘정보보안기사 학습’, ‘프로그래밍기능사 학습’, ‘SQLD 학습’, ‘Star 실습’을 검색하면 해당 연습을 모아 볼 수 있습니다.
- **매일 한 편씩** 공부할 때는 앱의 ‘오늘’에서 시작합니다. 복습일이 된 개념이 우선입니다. 새 개념은 평가 기록을 기준으로 다음에 공부할 수 있는 글이 많이 늘어나는 순서로 추천하므로 분야가 바뀔 수 있습니다.
- **한 질문을 이어서** 공부할 때는 ‘학습 경로’의 ‘둘러볼 분야’에서 분야를 고르고 질문을 펼칩니다. 아래 151개 질문에서 출발해 416편을 읽을 수 있습니다. ‘이어 읽기’는 같은 질문의 다음 글을 엽니다.
- **배경지식이 부족하면** 본문 위의 ‘먼저 읽기’에서 아직 평가하지 않은 선행 개념을 고릅니다. 여러 편을 거쳤다면 ‘직전에 읽던 글로’를 누릅니다. 처음 공부하던 글로 돌아가면 작성 중이던 답을 이어 쓸 수 있습니다. 다른 문제를 시작하거나 새로고침하기 전에는 답안을 저장하세요.
- **한 편을 마칠 때** 원리와 사례를 읽고 ‘본문 가리고 회상하기’를 누릅니다. 말로 답하고 ‘핵심 내용 비교하기’로 확인한 뒤 기억 상태를 평가합니다. 글로 답을 저장하는 일은 선택입니다.

단계 번호는 분야별로 매깁니다. B 트리 인덱스를 읽을 때는 데이터베이스 분야의 인덱스도 미리 알아야 합니다. 먼저 필요한 다른 분야의 글은 표의 세 번째 열에서 확인할 수 있습니다.

## 프로그래밍 기초 · 12편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 숫자를 입력하고 대입하면 이름마다 어떤 값과 자료형이 남을까? | [변수와 대입](../content/concepts/variable-assignment.md) → [자료형과 형 변환](../content/concepts/data-type-conversion.md) → [정수의 몫과 나머지](../content/concepts/floor-division-modulo.md) |  |
| 조건을 검사하는 순서와 반복 범위에 따라 어느 문장이 몇 번 실행될까? | [비교 연산과 단락 평가](../content/concepts/short-circuit-evaluation.md) → [조건 분기와 실행 순서](../content/concepts/conditional-branch.md) → [반복문과 range의 범위](../content/concepts/for-loop-range.md) |  |
| 함수를 호출하거나 목록을 복사한 뒤 원래 값은 어떻게 달라질까? | [함수의 매개변수와 반환값](../content/concepts/function-parameters-return.md) → [지역 변수와 이름의 유효 범위](../content/concepts/local-variable-scope.md) → [리스트의 참조와 얕은 복사](../content/concepts/list-aliasing-copy.md) | [리스트와 위치 번호](../content/concepts/ordered-list.md) |
| 같은 메서드를 호출해도 객체에 따라 결과가 다른 이유는 무엇일까? | [클래스와 인스턴스](../content/concepts/class-instance.md) → [상속과 메서드 재정의](../content/concepts/method-overriding.md) → [다형성과 덕 타이핑](../content/concepts/polymorphism.md) |  |

## 자료구조·알고리즘 · 28편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 읽은 순서, 서로 다른 책의 수, 책마다 읽은 횟수를 각각 어떻게 기록할까? | [리스트와 위치 번호](../content/concepts/ordered-list.md) → [집합](../content/concepts/set.md) → [딕셔너리와 키·값](../content/concepts/dictionary.md) |  |
| 같은 순서로 넣어도 실행 취소와 인쇄 대기열은 왜 꺼내는 순서가 다를까? | [스택](../content/concepts/stack.md) → [큐](../content/concepts/queue.md) |  |
| 명단 절반을 살펴보지 않아도 되는 조건은 무엇일까? | [순차 탐색](../content/concepts/linear-search.md) → [정렬과 동점 처리](../content/concepts/sorting.md) → [이진 탐색](../content/concepts/binary-search.md) |  |
| 책이 열 권에서 십만 권으로 늘면 비교 횟수와 추가 저장 공간은 어떻게 달라질까? | [시간 복잡도](../content/concepts/time-complexity.md) → [공간 복잡도](../content/concepts/space-complexity.md) |  |
| 책장 중간에 한 권을 끼울 때 뒤의 책을 옮길까, 다음 책을 가리키는 표시를 바꿀까? | [배열](../content/concepts/array.md) → [연결 리스트](../content/concepts/linked-list.md) |  |
| 서로 다른 두 책이 같은 칸에 배정되면 어떤 정보로 구별할까? | [해시 함수](../content/concepts/hash-function.md) → [해시 충돌](../content/concepts/hash-collision.md) |  |
| 번호가 연속된 책을 찾을 때 첫 번호까지 내려간 뒤에는 어디를 읽을까? | [트리](../content/concepts/tree.md) → [B 트리 인덱스](../content/concepts/btree-index.md) | [데이터베이스 인덱스](../content/concepts/database-index.md) |
| 같은 도서 번호를 넣어도 순서에 따라 탐색 비용이 달라지는 이유는 무엇일까? | [이진 탐색 트리](../content/concepts/binary-search-tree.md) → [AVL 트리와 회전](../content/concepts/avl-tree.md) |  |
| 복습 예정일이 가장 이른 카드를 어떻게 먼저 꺼낼까? | [우선순위 큐](../content/concepts/priority-queue.md) → [이진 힙과 최소 힙](../content/concepts/binary-heap.md) |  |
| 연결된 글을 가까운 곳부터 찾을 때와 한 갈래씩 끝까지 읽을 때의 차이는 무엇일까? | [그래프와 방향 간선](../content/concepts/graph.md) → [인접 리스트와 인접 행렬](../content/concepts/graph-representation.md) → [너비 우선 탐색](../content/concepts/breadth-first-search.md) → [깊이 우선 탐색](../content/concepts/depth-first-search.md) |  |
| 선행 순서를 모두 지키는 문제와 이동 비용이 가장 적은 길을 찾는 문제는 어떻게 다를까? | [위상 정렬](../content/concepts/topological-sort.md) → [다익스트라 최단 경로 알고리즘](../content/concepts/dijkstra.md) |  |
| 정렬할 자료를 위치로 나누는 방법과 기준값으로 나누는 방법은 어떻게 다를까? | [병합 정렬](../content/concepts/merge-sort.md) → [퀵 정렬과 피벗](../content/concepts/quick-sort.md) |  |

## 데이터베이스 · 54편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 제목이 같은 책 두 권과 각 대출을 어떻게 구분할까? | [관계형 데이터베이스와 테이블](../content/concepts/database-table.md) → [기본 키](../content/concepts/primary-key.md) → [외래 키](../content/concepts/foreign-key.md) |  |
| 회원 한 명과 수강 신청 한 건을 무엇으로 구별할까? | [개체와 인스턴스](../content/concepts/data-entity.md) → [개체의 속성과 유도 속성](../content/concepts/entity-attribute.md) → [후보 키의 유일성과 최소성](../content/concepts/candidate-key.md) |  |
| 가장 싼 책이 여러 권이면 어떤 한 권을 고를까? | [SQL 조회와 조건](../content/concepts/sql-select.md) → [정렬과 결과 개수 제한](../content/concepts/sql-order-limit.md) |  |
| 무료와 가격 미정을 구분하고 음수 입력을 막으려면? | [SQL 행 추가·수정·삭제](../content/concepts/sql-changes.md) → [SQL의 NULL](../content/concepts/sql-null.md) → [값의 범위를 지키는 CHECK](../content/concepts/check-constraint.md) |  |
| 여러 강좌를 신청할 수 있게 하면서 같은 강좌의 중복 신청은 어떻게 막을까? | [개체 관계의 최소·최대 참여 수](../content/concepts/relationship-cardinality.md) → [다대다 관계와 연결 테이블](../content/concepts/junction-table.md) → [고유 제약과 NULL](../content/concepts/unique-constraint.md) |  |
| 대출이 전혀 없는 회원의 건수가 왜 1로 집계될까? | [테이블 조인](../content/concepts/sql-join.md) → [그룹별 집계와 COUNT](../content/concepts/sql-aggregate.md) |  |
| 제목 인덱스가 있는데도 표를 모두 읽는 이유는 무엇일까? | [데이터베이스 인덱스](../content/concepts/database-index.md) → [쿼리 실행 계획](../content/concepts/query-plan.md) |  |
| 이체 도중 입금만 실패하면 어느 변경까지 취소할까? | [트랜잭션](../content/concepts/transaction.md) → [ACID](../content/concepts/acid.md) |  |
| 참조한 행을 지우거나 작업을 되돌리거나 다시 보낼 때 어떤 기록이 남을까? | [외래 키의 삭제 규칙](../content/concepts/foreign-key-actions.md) → [트랜잭션 저장점](../content/concepts/savepoint.md) → [PostgreSQL의 UPSERT](../content/concepts/postgres-upsert.md) |  |
| 같은 재고를 두 번 읽을 때 다른 주문의 변경은 언제 보일까? | [잠금](../content/concepts/locking.md) → [MVCC](../content/concepts/mvcc.md) → [트랜잭션 격리 수준](../content/concepts/isolation-level.md) |  |
| 서버가 갑자기 멈췄을 때와 실수로 삭제를 확정했을 때 어떻게 복구할까? | [선행 기록 로그와 재실행](../content/concepts/write-ahead-log.md) → [데이터베이스 체크포인트](../content/concepts/database-checkpoint.md) → [특정 시점 복구](../content/concepts/point-in-time-recovery.md) |  |
| 수업 제목과 소속 지점 이름을 어느 표에 한 번씩 두면 될까? | [함수 종속](../content/concepts/functional-dependency.md) → [제1정규형과 반복 항목](../content/concepts/first-normal-form.md) → [제2정규형과 부분 종속](../content/concepts/second-normal-form.md) → [제3정규형과 이행 종속](../content/concepts/third-normal-form.md) |  |
| 여러 대출 기록에서 회원만 찾을 때 어떤 중복이 사라질까? | [EXISTS와 하위 질의](../content/concepts/sql-exists.md) → [UNION과 UNION ALL](../content/concepts/sql-union.md) |  |
| 회원별 대출 현황을 요약하면서 개별 대출 일수도 보려면 어떻게 할까? | [공통 테이블 식과 WITH](../content/concepts/sql-cte.md) → [윈도 함수와 행별 집계](../content/concepts/sql-window-function.md) |  |
| 저장해 둔 대출 현황에서 방금 반납한 책이 왜 계속 보일까? | [일반 뷰](../content/concepts/sql-view.md) → [구체화 뷰](../content/concepts/materialized-view.md) |  |
| 중복을 없애고 조건별로 건수를 셀 때 기준은 무엇일까? | [SQL DISTINCT와 결과 행의 중복](../content/concepts/sql-distinct.md) → [SQL CASE 조건식](../content/concepts/sql-case.md) → [SQL 집계별 FILTER](../content/concepts/sql-aggregate-filter.md) |  |
| 같은 두 표에서 같은 짝을 찾는 방법이 왜 여러 가지일까? | [중첩 루프 조인](../content/concepts/nested-loop-join.md) → [해시 조인](../content/concepts/hash-join.md) → [병합 조인](../content/concepts/merge-join.md) | [해시 함수](../content/concepts/hash-function.md) · [정렬과 동점 처리](../content/concepts/sorting.md) |
| 자주 쓰는 조회에 맞춰 인덱스에 무엇을 담을까? | [복합 B 트리 인덱스](../content/concepts/multicolumn-index.md) → [부분 인덱스](../content/concepts/partial-index.md) → [인덱스 전용 스캔](../content/concepts/index-only-scan.md) |  |
| 예상 비용이 낮아졌다면 실제 읽기 작업과 대기 시간도 줄었을까? | [PostgreSQL 통계 갱신](../content/concepts/postgres-analyze.md) → [HypoPG 가상 인덱스](../content/concepts/hypopg.md) → [PostgreSQL 버퍼 사용량 읽기](../content/concepts/postgres-explain-buffers.md) |  |
| 한 화면을 여는 동안 어떤 조회가 자주 실행되고 어디에서 기다릴까? | [마지막 키로 다음 쪽 읽기](../content/concepts/keyset-pagination.md) → [pg_stat_statements로 조회 부담 비교하기](../content/concepts/pg-stat-statements.md) → [데이터베이스 연결 풀](../content/concepts/database-connection-pool.md) |  |

## 네트워크 · 33편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 도서관 웹 주소에서 서버 주소를 어떻게 찾을까? | [클라이언트와 서버](../content/concepts/client-server.md) → [웹 주소의 구조](../content/concepts/web-url.md) → [IP 주소와 패킷 전달](../content/concepts/ip-address.md) → [DNS 이름 조회](../content/concepts/dns.md) |  |
| 순서가 바뀌거나 일부 데이터가 사라지면 누가 처리할까? | [TCP와 바이트 스트림](../content/concepts/tcp.md) → [UDP와 데이터그램](../content/concepts/udp.md) |  |
| 책을 읽고 메모를 남길 때 요청과 결과를 어떻게 구분할까? | [HTTP 요청과 응답](../content/concepts/http-message.md) → [HTTP 메서드](../content/concepts/http-method.md) → [HTTP 상태 코드](../content/concepts/http-status.md) |  |
| 표지 파일은 다시 받을 필요가 있을까? 저장 응답을 놓치면 같은 요청을 다시 보내도 될까? | [HTTP 캐시와 재검증](../content/concepts/http-cache.md) → [HTTP 메서드의 멱등성](../content/concepts/http-idempotency.md) |  |
| 같은 목적지에 맞는 경로가 여러 개라면 어떻게 고를까? | [IPv4 주소와 네트워크 접두사](../content/concepts/ip-prefix.md) → [라우팅 테이블과 최장 접두사 일치](../content/concepts/routing-table.md) → [자율 시스템과 내부·외부 라우팅](../content/concepts/routing-domains.md) | [이진수와 자릿값](../content/concepts/binary-number.md) |
| 서버 한 곳에서 여러 연결과 서비스를 어떻게 구별할까? | [포트 번호](../content/concepts/port-number.md) → [TCP 연결과 소켓 쌍](../content/concepts/tcp-connection.md) → [TCP 연결 수립과 세 번의 교환](../content/concepts/tcp-handshake.md) → [TCP 흐름 제어와 수신 윈도](../content/concepts/tcp-flow-control.md) |  |
| 작은 요청과 큰 파일의 응답 시간을 각각 무엇이 좌우할까? | [왕복 시간](../content/concepts/round-trip-time.md) → [네트워크 대역폭과 처리량](../content/concepts/network-throughput.md) | [비트와 바이트](../content/concepts/bit-byte.md) |
| 서로 다른 웹 요청에서 브라우저가 같은 설정을 보내는 원리는 무엇일까? | [HTTP 쿠키](../content/concepts/http-cookie.md) |  |
| 전송한 값이 바뀌거나 사라지면 어느 쪽이 어떻게 복구할까? | [패리티 비트와 오류 검출](../content/concepts/parity-bit.md) → [반복 부호와 오류 정정](../content/concepts/repetition-code.md) → [정지 대기 자동 재전송](../content/concepts/stop-and-wait.md) → [Go-Back-N 재전송](../content/concepts/go-back-n.md) | [비트와 바이트](../content/concepts/bit-byte.md) |
| 목적지가 다른 네트워크에 있으면 첫 프레임을 누구에게 보낼까? | [이더넷 프레임과 MAC 주소](../content/concepts/ethernet-frame.md) → [스위치의 MAC 주소 학습](../content/concepts/ethernet-switch.md) → [ARP와 다음 홉의 주소](../content/concepts/address-resolution-protocol.md) |  |
| 여러 기기가 자기 주소를 얻은 뒤 어떻게 한 외부 주소로 통신할까? | [DHCP와 IPv4 주소 임대](../content/concepts/dhcp-lease.md) → [NAT와 포트 변환](../content/concepts/network-address-translation.md) |  |
| 주소를 나눌 때 몇 대까지 쓸 수 있고, 경로는 어디까지 합칠 수 있을까? | [IPv4 서브넷과 호스트 수](../content/concepts/ipv4-subnetting.md) → [가변 길이 서브넷 마스크](../content/concepts/variable-length-subnet-mask.md) → [슈퍼네팅과 경로 요약](../content/concepts/route-aggregation.md) |  |

**세 분야를 연결하는 연습** · 두 번의 독서 기록과 한 번의 저장 요청을 두 번 보낸 경우를 구분해 보세요. 도서 번호만 집합에 담으면 읽은 횟수가 사라집니다. 대출 번호처럼 각 사건을 구별할 키가 필요합니다. 이 앱에서 같은 복습을 다시 보낼 때 어떤 키를 유지하고, 새로 평가할 때 무엇을 바꾸는지 멱등성 글로 확인하세요.

## 웹 개발 · 15편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 서버는 경로와 본문에서 무엇을 읽고 어떤 필드만 돌려줄까? | [API 경로 매개변수와 쿼리 매개변수](../content/concepts/api-path-query.md) → [API 요청 본문 모델](../content/concepts/api-request-body.md) → [API 응답 모델과 필드 선택](../content/concepts/api-response-model.md) | [웹 주소의 구조](../content/concepts/web-url.md) |
| 입력값이 빠졌거나 모르는 키가 섞였을 때 어떻게 처리할까? | [실행 시 입력 검증](../content/concepts/runtime-validation.md) → [필드 생략과 null](../content/concepts/optional-nullable.md) → [객체의 미등록 키 처리](../content/concepts/unknown-object-keys.md) |  |
| 예전 앱이 저장한 이진 메시지를 새 앱도 같은 뜻으로 읽을 수 있을까? | [프로토콜 버퍼의 필드 번호](../content/concepts/protobuf-field-number.md) → [프로토콜 버퍼에서 값의 존재 확인](../content/concepts/protobuf-presence.md) → [삭제한 필드 번호의 예약](../content/concepts/protobuf-reserved.md) | [비트와 바이트](../content/concepts/bit-byte.md) |
| 긴 파일을 한글이 깨지지 않게 읽고 쓰기 속도와 완료 시점을 어떻게 판단할까? | [스트림 조각과 문자 복원](../content/concepts/stream-decoding.md) → [스트림 배압과 쓰기 속도](../content/concepts/stream-backpressure.md) → [스트림 파이프라인의 완료와 실패](../content/concepts/stream-pipeline.md) | [UTF-8 문자 인코딩](../content/concepts/utf-8.md) |
| 목록의 첫 행을 지우면 합계와 입력 중인 값은 어떻게 될까? | [화면의 반응형 상태](../content/concepts/reactive-state.md) → [원본에서 계산하는 파생 상태](../content/concepts/derived-state.md) → [목록 렌더링과 항목 키](../content/concepts/keyed-list.md) | [리스트와 위치 번호](../content/concepts/ordered-list.md) |

## 정보보안 · 22편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 성적표가 노출되거나 바뀌거나 제때 열리지 않을 때 각각 무엇을 지켜야 할까? | [정보의 기밀성](../content/concepts/confidentiality.md) → [정보의 무결성](../content/concepts/data-integrity.md) → [정보보호에서의 가용성](../content/concepts/information-availability.md) |  |
| 로그인한 뒤 다음 요청에서도 같은 사용자임을 어떻게 확인할까? | [사용자 인증](../content/concepts/authentication.md) → [접근 권한 확인과 인가](../content/concepts/authorization.md) → [웹 세션](../content/concepts/web-session.md) | [HTTP 쿠키](../content/concepts/http-cookie.md) |
| 역할에 따라 필요한 권한만 주려면 무엇을 확인해야 할까? | [최소 권한 원칙](../content/concepts/least-privilege.md) → [역할 기반 접근 제어](../content/concepts/role-based-access.md) |  |
| 같은 역할의 두 사람에게도 승인 결과가 달라질 수 있는 이유는 무엇일까? | [속성 기반 접근 제어](../content/concepts/attribute-based-access-control.md) → [기본 거부 원칙](../content/concepts/deny-by-default.md) → [직무 분리](../content/concepts/separation-of-duties.md) |  |
| 파일을 비밀로 전송할 때와 배포한 파일의 출처를 확인할 때 누가 어떤 키를 쓸까? | [대칭키 암호](../content/concepts/symmetric-encryption.md) → [공개키 암호화](../content/concepts/public-key-encryption.md) → [디지털 서명](../content/concepts/digital-signature.md) |  |
| 학습 사이트와 연결할 때 통신 내용과 서버 이름은 어떻게 확인할까? | [TLS와 통신 구간 보호](../content/concepts/tls.md) → [서버 인증서와 이름 확인](../content/concepts/server-certificate.md) | [TCP와 바이트 스트림](../content/concepts/tcp.md) · [HTTP 요청과 응답](../content/concepts/http-message.md) |
| 비밀번호를 확인할 때 해시·솔트·계산 비용은 각각 어떤 역할을 할까? | [암호학적 해시 함수](../content/concepts/cryptographic-hash.md) → [비밀번호 솔트](../content/concepts/password-salt.md) → [키 스트레칭과 계산 비용](../content/concepts/key-stretching.md) | [해시 함수](../content/concepts/hash-function.md) |
| 변경 과정을 확인하려면 어떤 기록을 언제까지 남겨야 할까? | [감사 로그와 감사 추적](../content/concepts/audit-trail.md) → [로그의 민감정보 제외와 마스킹](../content/concepts/log-redaction.md) → [로그 보존 기간과 파기](../content/concepts/log-retention.md) | [로그](../content/concepts/logs.md) |

## 컴퓨터 구조·운영체제 · 38편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 한글 한 글자의 번호와 파일에 기록되는 바이트 수는 어떻게 다를까? | [비트와 바이트](../content/concepts/bit-byte.md) → [이진수와 자릿값](../content/concepts/binary-number.md) → [유니코드와 코드 포인트](../content/concepts/unicode.md) → [UTF-8 문자 인코딩](../content/concepts/utf-8.md) |
| 메모에서 고친 글은 왜 저장하기 전에 전원을 끄면 사라질 수 있을까? | [CPU와 명령어 실행](../content/concepts/cpu.md) → [주기억장치와 RAM](../content/concepts/main-memory.md) → [보조기억장치와 파일 저장](../content/concepts/secondary-storage.md) |
| 같은 앱을 두 번 실행하는 것과 한 앱에서 두 작업을 하는 것은 어떻게 다를까? | [프로그램과 프로세스](../content/concepts/process.md) → [스레드와 공유 메모리](../content/concepts/thread.md) |
| 입력을 기다리는 동안 CPU는 어떻게 다른 작업을 이어 갈까? | [프로세스의 실행·준비·대기](../content/concepts/process-state.md) → [문맥 교환](../content/concepts/context-switch.md) |
| 끝난 프로그램의 정보가 왜 프로세스 목록에 남을까? | [부모와 자식 프로세스](../content/concepts/parent-child-process.md) → [좀비 프로세스](../content/concepts/zombie-process.md) |
| 프로그램이 가리킨 주소의 데이터가 아직 메모리에 없으면 어떻게 될까? | [가상 메모리와 주소 변환](../content/concepts/virtual-memory.md) → [페이지 폴트](../content/concepts/page-fault.md) |
| 서로 다른 프로세스가 같은 번호로 다른 파일을 읽을 수 있을까? | [파일 디스크립터](../content/concepts/file-descriptor.md) |
| 이웃한 메모리를 읽고 같은 값을 두 코어가 고치면 캐시는 어떻게 동작할까? | [참조 지역성](../content/concepts/locality.md) → [CPU 캐시와 적중률](../content/concepts/cpu-cache.md) → [캐시 쓰기 정책](../content/concepts/cache-write-policy.md) → [캐시 일관성](../content/concepts/cache-coherence.md) |
| 파일 읽기를 누가 요청하고, 데이터를 누가 옮기고, 완료는 어떻게 알릴까? | [시스템 호출](../content/concepts/system-call.md) → [입출력 인터럽트](../content/concepts/interrupt.md) → [직접 메모리 접근](../content/concepts/dma.md) |
| CPU와 디스크가 밀린 요청을 처리하는 순서는 어떻게 정할까? | [CPU 스케줄링과 대기 시간](../content/concepts/cpu-scheduling.md) → [라운드 로빈 스케줄링](../content/concepts/round-robin.md) → [디스크 스케줄링](../content/concepts/disk-scheduling.md) |
| 프로그램은 어떤 공간을 쓰고, 메모리에서 데이터의 실제 위치는 어떻게 찾을까? | [프로세스 메모리의 네 영역](../content/concepts/process-memory-layout.md) → [메모리 단편화](../content/concepts/memory-fragmentation.md) → [주소 변환 캐시(TLB)](../content/concepts/tlb.md) → [페이지 교체와 FIFO·LRU](../content/concepts/page-replacement.md) |
| 여러 스레드가 함께 일할 때 무엇을 잠그고 어떤 조건을 기다릴까? | [경쟁 상태](../content/concepts/race-condition.md) → [뮤텍스와 상호 배제](../content/concepts/mutex.md) → [세마포어와 동시 사용 한도](../content/concepts/semaphore.md) → [모니터와 조건 변수](../content/concepts/monitor.md) |
| 빈 장치가 있는데도 다음 요청을 보류해야 하는 이유는 무엇일까? | [교착 상태와 순환 대기](../content/concepts/deadlock.md) → [은행가 알고리즘과 안전 상태](../content/concepts/bankers-algorithm.md) |
| 같은 숫자를 컴퓨터에 담아도 범위를 넘치거나 반올림되는 이유는 무엇일까? | [2의 보수와 정수의 범위](../content/concepts/twos-complement.md) → [이진 부동소수점과 반올림](../content/concepts/floating-point.md) |

## 소프트웨어 공학 · 51편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 두 사람이 같은 줄을 고쳤다면 어떤 버전들이 필요할까? | [Git 커밋](../content/concepts/git-commit.md) → [Git 브랜치](../content/concepts/git-branch.md) → [병합 충돌](../content/concepts/merge-conflict.md) |  |
| 지난 배포를 재현하려면 소스 코드 이외에 무엇을 기록해야 할까? | [소프트웨어 형상관리](../content/concepts/software-configuration-management.md) |  |
| 계산은 맞는데 저장 결과가 틀렸다면 어디까지 함께 검사해야 할까? | [단위 테스트](../content/concepts/unit-test.md) → [통합 테스트](../content/concepts/integration-test.md) |  |
| 정답을 계산하기 어려울 때 바꿔 볼 입력과 자동으로 점검할 관계는 무엇일까? | [메타모픽 테스트](../content/concepts/metamorphic-testing.md) → [지속적 통합](../content/concepts/continuous-integration.md) |  |
| 학습자가 원하는 일을 어떻게 적고, 그 요구가 실제 검사까지 이어졌는지 어떻게 확인할까? | [소프트웨어 요구사항](../content/concepts/software-requirement.md) → [사용자 스토리](../content/concepts/user-story.md) → [인수 조건](../content/concepts/acceptance-criteria.md) → [요구사항 추적성](../content/concepts/requirements-traceability.md) |  |
| 검색 화면에서 저장소까지 어떤 역할이 필요하고, 왜 그렇게 나눴는지 어떻게 남길까? | [소프트웨어 아키텍처](../content/concepts/software-architecture.md) → [계층형 아키텍처](../content/concepts/layered-architecture.md) → [아키텍처 결정 기록](../content/concepts/architecture-decision-record.md) |  |
| ‘저장이 빨라야 한다’는 말을 어떻게 측정하고 기록 보존과 함께 설계를 평가할까? | [소프트웨어 품질 속성](../content/concepts/quality-attribute.md) → [품질 속성 시나리오](../content/concepts/quality-attribute-scenario.md) → [아키텍처 절충점 분석 방법(ATAM)](../content/concepts/atam.md) |  |
| 복습일 계산 규칙을 바꿀 때 왜 어떤 설계에서는 화면과 테스트까지 함께 고쳐야 할까? | [정보 은닉](../content/concepts/information-hiding.md) → [결합도와 응집도](../content/concepts/coupling-and-cohesion.md) → [의존성 주입](../content/concepts/dependency-injection.md) |  |
| 허용 범위가 있는 입력과 여러 조건이 얽힌 예약을 어떤 사례로 시험할까? | [동등 분할 테스트](../content/concepts/equivalence-partitioning.md) → [경계값 분석](../content/concepts/boundary-value-analysis.md) → [결정 테이블 테스트](../content/concepts/decision-table-testing.md) |  |
| 요구가 바뀌었을 때 이전 동작을 지키면서 새 규칙과 실제 사용 흐름을 어떻게 확인할까? | [회귀 테스트](../content/concepts/regression-testing.md) → [리팩터링](../content/concepts/refactoring.md) → [테스트 주도 개발](../content/concepts/test-driven-development.md) → [종단 간 테스트](../content/concepts/end-to-end-testing.md) |  |
| 코드와 자료를 찾고 어느 변경에서 동작이 달라졌는지 어떻게 좁힐까? | [ripgrep 문자열 검색](../content/concepts/ripgrep.md) → [jq로 JSON 필터링](../content/concepts/jq-json-filter.md) → [Git 작업 트리 분리](../content/concepts/git-worktree.md) → [Git 이분 탐색](../content/concepts/git-bisect.md) |  |
| 서식과 규칙, 타입 검사는 각각 어떤 문제를 찾을까? | [Prettier 코드 서식 정리](../content/concepts/prettier.md) → [ESLint 규칙 검사](../content/concepts/eslint.md) → [TypeScript 타입 검사](../content/concepts/typescript-no-emit.md) |  |
| 환경을 새로 준비하고 자동 검사를 어떤 순서로 실행할까? | [npm ci 의존성 설치](../content/concepts/npm-ci.md) → [GitHub Actions 워크플로](../content/concepts/github-actions.md) |  |
| 가짜 함수와 시계로 확인할 수 있는 동작은 어디까지이며 언제 실제 DB가 필요할까? | [Jest 모의 함수](../content/concepts/jest-mock-function.md) → [Jest 가상 타이머](../content/concepts/jest-fake-timers.md) → [Testcontainers를 이용한 DB 테스트](../content/concepts/testcontainers-database.md) | [컨테이너](../content/concepts/container.md) |
| 목록 순서와 응답 속도, 앞선 로그인 기록이 달라져도 같은 화면 동작을 시험하려면 어떻게 할까? | [Playwright 요소 찾기](../content/concepts/playwright-locator.md) → [Playwright의 자동 재시도 검증](../content/concepts/playwright-retrying-assertion.md) → [브라우저 컨텍스트 격리](../content/concepts/playwright-browser-context.md) |  |
| 응답이 느려질 때도 계획한 부하를 보냈는지, 시험을 통과했는지 어떻게 구분할까? | [k6의 개방형·폐쇄형 부하 모델](../content/concepts/k6-load-model.md) → [k6의 응답 검사와 합격 기준](../content/concepts/k6-checks-thresholds.md) | [메트릭](../content/concepts/metrics.md) |
| 같은 대출 업무를 이용자의 목표, 일의 순서, 한 권의 상태로 각각 어떻게 그릴까? | [UML 유스케이스 다이어그램](../content/concepts/uml-use-case.md) → [UML 활동 다이어그램](../content/concepts/uml-activity.md) → [UML 상태 기계 다이어그램](../content/concepts/uml-state-machine.md) |  |
| 코드를 바꾸기 어렵다는 판단에 어떤 근거를 붙일 수 있을까? | [맥케이브 순환 복잡도](../content/concepts/cyclomatic-complexity.md) → [코드 냄새와 설계 점검](../content/concepts/code-smell.md) → [기술 부채와 변경 비용](../content/concepts/technical-debt.md) | [그래프와 방향 간선](../content/concepts/graph.md) |

## 인프라·운영 · 50편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 같은 앱을 두 번 띄울 때 운영체제와 파일 중 무엇을 함께 쓸까? | [가상 머신](../content/concepts/virtual-machine.md) → [컨테이너](../content/concepts/container.md) → [컨테이너 이미지와 레이어](../content/concepts/container-image.md) |  |
| 앱과 DB를 함께 실행하고 외부 요청을 앱에 보내려면 역할을 어떻게 나눌까? | [Docker Compose](../content/concepts/docker-compose.md) → [리버스 프록시](../content/concepts/reverse-proxy.md) | [HTTP 요청과 응답](../content/concepts/http-message.md) |
| 서버 관리를 맡겨도 개발자가 확인해야 하는 동작은 무엇일까? | [서버리스 컴퓨팅](../content/concepts/serverless-computing.md) |  |
| 저장이 느려진 시점과 그때 실패한 요청을 어떻게 찾을까? | [메트릭](../content/concepts/metrics.md) → [로그](../content/concepts/logs.md) |  |
| 클라우드를 쓸 때 무엇을 맡기고 어느 지역에 자원을 둘까? | [클라우드 컴퓨팅](../content/concepts/cloud-computing.md) → [클라우드 서비스 모델](../content/concepts/cloud-service-models.md) → [리전과 가용 영역](../content/concepts/availability-zone.md) |  |
| 요청을 받을 서버를 고르고 필요한 수를 어떻게 조절할까? | [부하 분산](../content/concepts/load-balancing.md) → [시작·생존·준비 상태 점검](../content/concepts/health-probes.md) → [수평 자동 확장](../content/concepts/horizontal-autoscaling.md) |  |
| 작업에 맞는 저장소를 고르고 덮어쓴 파일을 되살리려면 무엇을 확인할까? | [블록·파일·객체 스토리지](../content/concepts/cloud-storage-types.md) → [객체 버전 관리](../content/concepts/object-versioning.md) |  |
| 같은 정보를 반복해서 요청할 때 어느 곳의 사본을 다시 쓸까? | [콘텐츠 전송 네트워크](../content/concepts/content-delivery-network.md) → [캐시 어사이드](../content/concepts/cache-aside.md) | [HTTP 캐시와 재검증](../content/concepts/http-cache.md) |
| 응답이 늦을 때 얼마나 기다리고 언제 다시 시도하거나 멈출까? | [요청 시간 제한](../content/concepts/request-timeout.md) → [지수 백오프와 지터](../content/concepts/retry-backoff-jitter.md) → [회로 차단기 패턴](../content/concepts/circuit-breaker.md) | [클라이언트와 서버](../content/concepts/client-server.md) |
| 저장 직후 다른 서비스에 일을 맡길 때 누락과 중복을 어떻게 다룰까? | [메시지 큐와 작업 분담](../content/concepts/message-queue.md) → [발행·구독 패턴](../content/concepts/publish-subscribe.md) → [트랜잭셔널 아웃박스](../content/concepts/transactional-outbox.md) | [큐](../content/concepts/queue.md) · [트랜잭션](../content/concepts/transaction.md) |
| 여러 서버에 데이터를 나누거나 복제하면 읽는 값이 어떻게 달라질까? | [데이터 복제](../content/concepts/data-replication.md) → [데이터 수평·수직 분할](../content/concepts/data-partitioning.md) → [최종 일관성](../content/concepts/eventual-consistency.md) | [트랜잭션](../content/concepts/transaction.md) · [관계형 데이터베이스와 테이블](../content/concepts/database-table.md) |
| 여러 서버가 한 결정을 내릴 때 통신이 끊기면 무엇을 보장할 수 있을까? | [과반 정족수](../content/concepts/majority-quorum.md) → [Raft 분산 합의](../content/concepts/raft-consensus.md) → [CAP 정리](../content/concepts/cap-theorem.md) |  |
| 장애가 나면 얼마 동안 멈춰도 되고 어느 시점까지의 데이터를 살려야 할까? | [고가용성과 결함 허용](../content/concepts/high-availability.md) → [복구 시간 목표와 복구 시점 목표](../content/concepts/recovery-objectives.md) → [클라우드 재해 복구 전략](../content/concepts/disaster-recovery-strategies.md) |  |
| 이미지를 다시 만들거나 인프라를 바꾸기 전에 어느 부분이 달라지는지 어떻게 알까? | [Docker 빌드 캐시](../content/concepts/docker-build-cache.md) → [Terraform 변경 계획 읽기](../content/concepts/terraform-plan.md) |  |
| 앱을 교체하는 동안 쿠버네티스는 요청을 어디로 보내고 여유분을 얼마나 띄울까? | [Kubernetes Service로 파드 연결하기](../content/concepts/kubernetes-service.md) → [Kubernetes 롤링 업데이트](../content/concepts/kubernetes-rolling-update.md) | [포트 번호](../content/concepts/port-number.md) |
| 여러 서버의 요청량과 응답 시간을 한 화면에서 올바르게 읽으려면 무엇을 맞춰야 할까? | [PromQL로 초당 요청 수 읽기](../content/concepts/promql-rate.md) → [Grafana에서 지표 표 합치기](../content/concepts/grafana-join.md) |  |
| 여러 서비스의 기록에서 같은 요청을 찾고 겹친 작업 시간을 어떻게 계산할까? | [LogQL로 로그 범위 좁히기](../content/concepts/logql-filters.md) → [OpenTelemetry로 요청 흐름 추적하기](../content/concepts/opentelemetry-tracing.md) | [클라이언트와 서버](../content/concepts/client-server.md) |
| 지표가 많아질 때 관측 비용과 응답 시간의 해석을 어떻게 관리할까? | [Prometheus 레이블 조합과 시계열 수](../content/concepts/prometheus-cardinality.md) → [히스토그램에서 응답 시간 분위수 추정하기](../content/concepts/prometheus-histogram-quantile.md) → [Prometheus 기록 규칙](../content/concepts/prometheus-recording-rule.md) |  |
| 주문이 잘 처리됐다는 측정값, 운영팀의 목표, 고객과의 약속을 어떻게 구분할까? | [서비스 수준 지표](../content/concepts/service-level-indicator.md) → [서비스 수준 목표와 오류 예산](../content/concepts/service-level-objective.md) → [서비스 수준 협약](../content/concepts/service-level-agreement.md) |  |
| 서비스를 어디서 실행하고 새 버전에는 언제 요청을 보낼까? | [엣지 컴퓨팅과 연산 위치](../content/concepts/edge-computing.md) → [블루그린 배포](../content/concepts/blue-green-deployment.md) → [카나리 배포와 오류율 비교](../content/concepts/canary-deployment.md) |  |

## 인공지능·LLM · 88편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 다음 말을 예측하는 규칙은 언제 바뀌고 언제 쓰일까? | [학습과 추론](../content/concepts/training-and-inference.md) → [언어 모델](../content/concepts/language-model.md) |  |
| 같은 문장이 두 모델에서 차지하는 길이가 왜 다를까? | [토큰화](../content/concepts/tokenization.md) → [다음 토큰의 확률](../content/concepts/next-token-probability.md) → [문맥 창](../content/concepts/context-window.md) |  |
| 같은 단어라도 앞뒤 문맥에 따라 표현이 어떻게 달라질까? | [임베딩](../content/concepts/embedding.md) → [어텐션](../content/concepts/attention.md) → [트랜스포머](../content/concepts/transformer.md) |  |
| ‘다시 보내도 될까’라는 질문과 ‘요청 재전송’이라는 제목을 어떻게 연결할까? | [어휘 검색](../content/concepts/lexical-search.md) → [코사인 유사도](../content/concepts/cosine-similarity.md) → [의미 검색](../content/concepts/semantic-search.md) |  |
| 글을 나누다 조건과 결론이 갈라지면 답변에 어떤 영향이 있을까? | [문서 분할](../content/concepts/document-chunking.md) → [검색 결과 평가](../content/concepts/search-evaluation.md) → [검색 증강 생성(RAG)](../content/concepts/retrieval-augmented-generation.md) |  |
| 주어진 자료에 중복 저장 조건이 없다면 어떤 답을 요구해야 할까? | [프롬프트 엔지니어링](../content/concepts/prompt-engineering.md) → [언어 모델의 환각](../content/concepts/hallucination.md) |  |
| 내 컴퓨터에서 실행한 모델도 API로 호출할 수 있을까? | [API 모델과 공개 가중치](../content/concepts/api-and-open-weights.md) → [모델 카드 읽기](../content/concepts/model-card.md) → [양자화](../content/concepts/quantization.md) → [로컬 추론](../content/concepts/local-inference.md) → [추론 서버](../content/concepts/inference-server.md) | [클라이언트와 서버](../content/concepts/client-server.md) |
| 응답 일부를 받았을 때 도구가 실행됐는지, 최종 답이 맞는지 어떻게 확인할까? | [스트리밍 응답](../content/concepts/response-streaming.md) → [도구 호출](../content/concepts/tool-calling.md) → [모델 평가](../content/concepts/model-evaluation.md) |  |
| 읽는 시간과 5분 초과 여부를 예측할 때 입력과 목표는 어떻게 다를까? | [특성과 레이블](../content/concepts/features-and-labels.md) → [분류 모델](../content/concepts/classification.md) → [선형 회귀](../content/concepts/linear-regression.md) |  |
| 처음 보는 글에서도 모델이 잘 맞힐지 어떻게 검사할까? | [훈련·검증·테스트 세트](../content/concepts/dataset-split.md) → [머신러닝 데이터 누수](../content/concepts/data-leakage.md) → [과적합과 일반화](../content/concepts/overfitting.md) |  |
| 복습 기준을 바꾸면 잘못 추천한 글과 놓친 글은 몇 편이 될까? | [혼동 행렬](../content/concepts/confusion-matrix.md) → [분류의 정밀도와 재현율](../content/concepts/precision-recall.md) → [분류 임계값](../content/concepts/classification-threshold.md) |  |
| 예측 오차를 줄이려면 가중치를 어느 쪽으로 얼마나 바꿀까? | [회귀 손실과 평균제곱오차](../content/concepts/regression-loss.md) → [경사 하강법](../content/concepts/gradient-descent.md) → [학습률](../content/concepts/learning-rate.md) |  |
| 신경망이 예측을 만들고 가중치를 조정하기까지 어떤 계산을 거칠까? | [신경망의 노드와 은닉층](../content/concepts/neural-network.md) → [활성화 함수와 ReLU](../content/concepts/activation-function.md) → [역전파](../content/concepts/backpropagation.md) → [미니배치와 에포크](../content/concepts/mini-batch.md) |  |
| 학습 카드를 만드는 모델에 좋은 질문의 예시와 선호를 어떻게 가르칠까? | [언어 모델 사전학습](../content/concepts/language-pretraining.md) → [지도 미세 조정](../content/concepts/supervised-fine-tuning.md) → [LoRA와 저랭크 적응](../content/concepts/lora.md) → [직접 선호 최적화](../content/concepts/direct-preference-optimization.md) |  |
| 같은 대화를 넣어도 모델이 다른 문장을 이어 쓰는 이유는 뭘까? | [대화 서식](../content/concepts/chat-template.md) → [토큰 샘플링](../content/concepts/token-sampling.md) → [빔 탐색](../content/concepts/beam-search.md) |  |
| 모델 이름에 붙은 숫자와 글자로 계산량과 입력 종류를 어디까지 알 수 있을까? | [전문가 혼합 모델](../content/concepts/mixture-of-experts.md) → [시각 언어 모델](../content/concepts/vision-language-model.md) |  |
| 긴 설명서를 읽으며 답을 만들 때 어떤 계산을 재사용할 수 있을까? | [키·값 캐시](../content/concepts/kv-cache.md) → [그룹 질의 어텐션](../content/concepts/grouped-query-attention.md) → [공통 접두부 캐싱](../content/concepts/prefix-caching.md) |  |
| 짧은 답과 긴 답이 뒤섞일 때 서버는 어떻게 대기와 계산을 줄일까? | [연속 배치 처리](../content/concepts/continuous-batching.md) → [추측 디코딩](../content/concepts/speculative-decoding.md) |  |
| 검색할 글이 많아지면 어떻게 유력한 후보를 좁힐까? | [BM25 검색 점수](../content/concepts/bm25.md) → [계층형 근접 그래프 검색](../content/concepts/hnsw.md) → [벡터 검색의 필터 적용 시점](../content/concepts/vector-search-filter.md) | [그래프와 방향 간선](../content/concepts/graph.md) |
| 검색 결과 두 목록을 합친 뒤 필요한 글이 더 위에 왔는지 어떻게 확인할까? | [역순위 융합](../content/concepts/reciprocal-rank-fusion.md) → [교차 인코더 재정렬](../content/concepts/cross-encoder-reranking.md) → [평균 역순위](../content/concepts/mean-reciprocal-rank.md) |  |
| 질문과 문서에 어떤 정보를 더하고, 답의 어느 문장까지 근거로 확인할까? | [검색 질의 재작성](../content/concepts/query-rewriting.md) → [문맥 보강 검색](../content/concepts/contextual-retrieval.md) → [답변의 근거 충실도](../content/concepts/rag-faithfulness.md) |  |
| 모델의 제안이 도구 실행과 검증된 결과로 이어지려면 무엇이 필요할까? | [구조화 출력](../content/concepts/structured-output.md) → [모델 컨텍스트 프로토콜](../content/concepts/model-context-protocol.md) → [AI 에이전트의 실행 반복](../content/concepts/agent-loop.md) |  |
| 여러 검토자가 작업을 나눠 하다가 멈췄을 때 어디서부터 이어 갈까? | [에이전트 병렬 작업](../content/concepts/parallel-agent-workflow.md) → [에이전트 체크포인트](../content/concepts/agent-checkpoint.md) → [에이전트 중단과 재개](../content/concepts/agent-interrupt.md) |  |
| 같은 글에서 검색어가 잡히기도 하고 빠지기도 하는 이유는 무엇일까? | [Elasticsearch 텍스트 분석기](../content/concepts/elasticsearch-analyzer.md) → [역색인과 문서 번호 목록](../content/concepts/inverted-index.md) → [Elasticsearch 검색 조건과 필터](../content/concepts/elasticsearch-filter-context.md) | [집합](../content/concepts/set.md) |
| 어떤 기록을 분모에 넣어야 관계를 제대로 읽을 수 있을까? | [조건부 확률](../content/concepts/conditional-probability.md) → [베이즈 정리](../content/concepts/bayes-theorem.md) → [연관 규칙의 지지도·신뢰도·향상도](../content/concepts/association-rule-metrics.md) → [A/B 테스트](../content/concepts/ab-test.md) | [집합](../content/concepts/set.md) |
| 다음 시점의 값을 추정할 때 지난 관측값을 쓸까, 예상에서 벗어난 크기를 쓸까? | [자기회귀 모형](../content/concepts/autoregressive-model.md) → [이동평균 모형과 예측 오차](../content/concepts/moving-average-model.md) |  |
| 배송 지점의 수요를 추정하는 일과 배송 계획 후보를 개선하는 일은 어떻게 다를까? | [그래프 신경망과 이웃 정보](../content/concepts/graph-neural-network.md) → [유전 알고리즘과 후보 선택](../content/concepts/genetic-algorithm.md) | [그래프와 방향 간선](../content/concepts/graph.md) · [이진수와 자릿값](../content/concepts/binary-number.md) |
| 학습 자료를 많이 모으면 전체 사용자의 특성이 고르게 반영될까? | [확률 표본추출](../content/concepts/probability-sampling.md) → [비확률 표본추출](../content/concepts/nonprobability-sampling.md) → [표본 선택 편향](../content/concepts/sampling-bias.md) |  |
| 자료를 늘리면 평균은 어디로 가고, 반복해서 구한 평균들은 어떻게 흩어질까? | [대수의 법칙](../content/concepts/law-of-large-numbers.md) → [중심극한정리](../content/concepts/central-limit-theorem.md) |  |
| 평소와 동떨어진 관측값을 찾아내고 서로 비슷한 점들을 어떻게 묶을까? | [이상치와 대표값](../content/concepts/statistical-outlier.md) → [K평균 군집화](../content/concepts/k-means-clustering.md) → [DBSCAN과 밀도 기반 군집화](../content/concepts/dbscan.md) |  |

## IT 전략·관리 · 25편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 어떤 사업에 먼저 투자하고 누가 결정을 내릴까? | [프로젝트 거버넌스](../content/concepts/project-governance.md) → [프로젝트 포트폴리오 관리](../content/concepts/project-portfolio-management.md) → [프로그램 관리](../content/concepts/programme-management.md) |
| 시스템을 바꿀 이유와 실제 효과를 어떻게 확인할까? | [사업 타당성 검토](../content/concepts/business-case.md) → [편익 관리](../content/concepts/benefits-management.md) → [이해관계자 참여](../content/concepts/stakeholder-engagement.md) |
| 맡은 일을 어디까지 나누고 새 요청은 어떻게 반영할까? | [프로젝트 범위](../content/concepts/project-scope.md) → [작업 분류 체계](../content/concepts/work-breakdown-structure.md) → [프로젝트 기준선](../content/concepts/project-baseline.md) → [프로젝트 변경 통제](../content/concepts/project-change-control.md) |
| 어느 작업이 늦어지면 전체 일정도 밀릴까? | [작업 간 의존 관계](../content/concepts/schedule-dependency.md) → [주공정 경로](../content/concepts/critical-path.md) → [일정 여유 시간](../content/concepts/schedule-float.md) |
| 발생할 수 있는 일과 이미 드러난 문제를 어떻게 다룰까? | [프로젝트 위험 관리](../content/concepts/project-risk-management.md) → [위험 등록부](../content/concepts/risk-register.md) → [프로젝트 이슈 관리](../content/concepts/project-issue-management.md) |
| 돈을 덜 썼다면 예정대로 효율적으로 일한 걸까? | [획득가치 관리](../content/concepts/earned-value-management.md) → [일정성과지수](../content/concepts/schedule-performance-index.md) → [원가성과지수](../content/concepts/cost-performance-index.md) |
| 스크럼 팀은 이번에 무엇을 어디까지 끝낼지 어떻게 정할까? | [제품 백로그](../content/concepts/product-backlog.md) → [스프린트 목표](../content/concepts/sprint-goal.md) → [완료의 정의](../content/concepts/definition-of-done.md) |
| 시작한 일은 많은데 끝난 일이 적다면 어디를 살펴볼까? | [칸반](../content/concepts/kanban.md) → [진행 중 작업 수 제한](../content/concepts/work-in-progress-limit.md) → [칸반 흐름 지표](../content/concepts/kanban-flow-metrics.md) |

## 기출로 이어서 설명하기

[제137~140회 문항 색인](exam-topics.md)에서 주제를 고릅니다. 앱의 ‘답안 연습’에서 분야를 선택하고 연결된 개념과 기출을 고른 뒤 공식 문제지를 엽니다. 예를 들어 제140회 1교시 6번을 읽고, 코드가 일치하는 글과 표현이 달라도 뜻이 가까운 글을 함께 찾는 이유를 설명해 보세요. ‘핵심 내용 비교하기’에는 해당 글이 다루는 범위와 연습 예시가 나옵니다. 문제에서 더 요구하는 조건은 공식 문제지와 대조하세요.

[자료 확장 계획](plans/content-expansion.md)에는 416편의 조사 범위와 [출처 검토](content-review.md)·[등록](content-workflow.md) 절차가 있습니다.
