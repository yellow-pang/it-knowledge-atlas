# 기초부터 시작하는 IT 학습 순서

처음이라면 **[리스트와 위치 번호](../content/concepts/ordered-list.md)** 를 읽고 본문을 가린 채 “맨 앞에 책을 한 권 넣으면 마지막 책의 위치 번호는 어떻게 바뀔까?”를 설명해 보세요. 이미 코드를 읽을 수 있다면 아래에서 궁금한 질문으로 바로 시작해도 됩니다.

- **매일 한 편씩** 공부할 때는 앱의 ‘오늘’에서 시작합니다. 복습일이 된 개념이 우선입니다. 새 개념은 평가 기록을 기준으로 다음에 공부할 수 있는 글이 많이 늘어나는 순서로 추천하므로 분야가 바뀔 수 있습니다.
- **한 질문을 이어서** 공부할 때는 ‘학습 경로’의 ‘둘러볼 분야’에서 분야를 고르고 질문을 펼칩니다. 아래 75개 질문에서 출발해 200편을 읽을 수 있습니다. ‘이어 읽기’는 같은 질문의 다음 글을 엽니다.
- **배경지식이 부족하면** 본문 위의 ‘먼저 읽기’에서 아직 평가하지 않은 선행 개념을 고릅니다. 여러 편을 거쳤다면 ‘직전에 읽던 글로’를 누릅니다. 처음 공부하던 글로 돌아가면 작성 중이던 답을 이어 쓸 수 있습니다. 다른 문제를 시작하거나 새로고침하기 전에는 답안을 저장하세요.
- **한 편을 마칠 때** 원리와 사례를 읽고 ‘본문 가리고 회상하기’를 누릅니다. 말로 답하고 ‘핵심 내용 비교하기’로 확인한 뒤 기억 상태를 평가합니다. 글로 답을 저장하는 일은 선택입니다.

단계 번호는 분야별로 매깁니다. B 트리 인덱스를 읽을 때는 데이터베이스 분야의 인덱스도 미리 알아야 합니다. 먼저 필요한 다른 분야의 글은 표의 세 번째 열에서 확인할 수 있습니다.

## 자료구조·알고리즘 · 26편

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

## 데이터베이스 · 27편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 제목이 같은 책 두 권과 각 대출을 어떻게 구분할까? | [관계형 데이터베이스와 테이블](../content/concepts/database-table.md) → [기본 키](../content/concepts/primary-key.md) → [외래 키](../content/concepts/foreign-key.md) |
| 가장 싼 책이 여러 권이면 어떤 한 권을 고를까? | [SQL 조회와 조건](../content/concepts/sql-select.md) → [정렬과 결과 개수 제한](../content/concepts/sql-order-limit.md) |
| 무료와 가격 미정을 구분하고 음수 입력을 막으려면? | [SQL 행 추가·수정·삭제](../content/concepts/sql-changes.md) → [SQL의 NULL](../content/concepts/sql-null.md) → [값의 범위를 지키는 CHECK](../content/concepts/check-constraint.md) |
| 대출이 전혀 없는 회원의 건수가 왜 1로 집계될까? | [테이블 조인](../content/concepts/sql-join.md) → [그룹별 집계와 COUNT](../content/concepts/sql-aggregate.md) |
| 제목 인덱스가 있는데도 표를 모두 읽는 이유는 무엇일까? | [데이터베이스 인덱스](../content/concepts/database-index.md) → [쿼리 실행 계획](../content/concepts/query-plan.md) |
| 이체 도중 입금만 실패하면 어느 변경까지 취소할까? | [트랜잭션](../content/concepts/transaction.md) → [ACID](../content/concepts/acid.md) |
| 같은 재고를 두 번 읽을 때 다른 주문의 변경은 언제 보일까? | [잠금](../content/concepts/locking.md) → [MVCC](../content/concepts/mvcc.md) → [트랜잭션 격리 수준](../content/concepts/isolation-level.md) |
| 수업 제목과 소속 지점 이름을 어느 표에 한 번씩 두면 될까? | [함수 종속](../content/concepts/functional-dependency.md) → [제1정규형과 반복 항목](../content/concepts/first-normal-form.md) → [제2정규형과 부분 종속](../content/concepts/second-normal-form.md) → [제3정규형과 이행 종속](../content/concepts/third-normal-form.md) |
| 여러 대출 기록에서 회원만 찾을 때 어떤 중복이 사라질까? | [EXISTS와 하위 질의](../content/concepts/sql-exists.md) → [UNION과 UNION ALL](../content/concepts/sql-union.md) |
| 회원별 대출 현황을 요약하면서 개별 대출 일수도 보려면 어떻게 할까? | [공통 테이블 식과 WITH](../content/concepts/sql-cte.md) → [윈도 함수와 행별 집계](../content/concepts/sql-window-function.md) |
| 저장해 둔 대출 현황에서 방금 반납한 책이 왜 계속 보일까? | [일반 뷰](../content/concepts/sql-view.md) → [구체화 뷰](../content/concepts/materialized-view.md) |

## 네트워크 · 21편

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

**세 분야를 연결하는 연습** · 두 번의 독서 기록과 한 번의 저장 요청을 두 번 보낸 경우를 구분해 보세요. 도서 번호만 집합에 담으면 읽은 횟수가 사라집니다. 대출 번호처럼 각 사건을 구별할 키가 필요합니다. 이 앱에서 같은 복습을 다시 보낼 때 어떤 키를 유지하고, 새로 평가할 때 무엇을 바꾸는지 멱등성 글로 확인하세요.

## 정보보안 · 10편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 로그인한 뒤 다음 요청에서도 같은 사용자임을 어떻게 확인할까? | [사용자 인증](../content/concepts/authentication.md) → [접근 권한 확인과 인가](../content/concepts/authorization.md) → [웹 세션](../content/concepts/web-session.md) | [HTTP 쿠키](../content/concepts/http-cookie.md) |
| 역할에 따라 필요한 권한만 주려면 무엇을 확인해야 할까? | [최소 권한 원칙](../content/concepts/least-privilege.md) → [역할 기반 접근 제어](../content/concepts/role-based-access.md) |  |
| 학습 사이트와 연결할 때 통신 내용과 서버 이름은 어떻게 확인할까? | [TLS와 통신 구간 보호](../content/concepts/tls.md) → [서버 인증서와 이름 확인](../content/concepts/server-certificate.md) | [TCP와 바이트 스트림](../content/concepts/tcp.md) · [HTTP 요청과 응답](../content/concepts/http-message.md) |
| 비밀번호를 확인할 때 해시·솔트·계산 비용은 각각 어떤 역할을 할까? | [암호학적 해시 함수](../content/concepts/cryptographic-hash.md) → [비밀번호 솔트](../content/concepts/password-salt.md) → [키 스트레칭과 계산 비용](../content/concepts/key-stretching.md) | [해시 함수](../content/concepts/hash-function.md) |

## 컴퓨터 구조·운영체제 · 36편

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

## 소프트웨어 공학 · 28편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 두 사람이 같은 줄을 고쳤다면 어떤 버전들이 필요할까? | [Git 커밋](../content/concepts/git-commit.md) → [Git 브랜치](../content/concepts/git-branch.md) → [병합 충돌](../content/concepts/merge-conflict.md) |
| 지난 배포를 재현하려면 소스 코드 이외에 무엇을 기록해야 할까? | [소프트웨어 형상관리](../content/concepts/software-configuration-management.md) |
| 계산은 맞는데 저장 결과가 틀렸다면 어디까지 함께 검사해야 할까? | [단위 테스트](../content/concepts/unit-test.md) → [통합 테스트](../content/concepts/integration-test.md) |
| 정답을 계산하기 어려울 때 바꿔 볼 입력과 자동으로 점검할 관계는 무엇일까? | [메타모픽 테스트](../content/concepts/metamorphic-testing.md) → [지속적 통합](../content/concepts/continuous-integration.md) |
| 학습자가 원하는 일을 어떻게 적고, 그 요구가 실제 검사까지 이어졌는지 어떻게 확인할까? | [소프트웨어 요구사항](../content/concepts/software-requirement.md) → [사용자 스토리](../content/concepts/user-story.md) → [인수 조건](../content/concepts/acceptance-criteria.md) → [요구사항 추적성](../content/concepts/requirements-traceability.md) |
| 검색 화면에서 저장소까지 어떤 역할이 필요하고, 왜 그렇게 나눴는지 어떻게 남길까? | [소프트웨어 아키텍처](../content/concepts/software-architecture.md) → [계층형 아키텍처](../content/concepts/layered-architecture.md) → [아키텍처 결정 기록](../content/concepts/architecture-decision-record.md) |
| ‘저장이 빨라야 한다’는 말을 어떻게 측정하고 기록 보존과 함께 설계를 평가할까? | [소프트웨어 품질 속성](../content/concepts/quality-attribute.md) → [품질 속성 시나리오](../content/concepts/quality-attribute-scenario.md) → [아키텍처 절충점 분석 방법(ATAM)](../content/concepts/atam.md) |
| 복습일 계산 규칙을 바꿀 때 왜 어떤 설계에서는 화면과 테스트까지 함께 고쳐야 할까? | [정보 은닉](../content/concepts/information-hiding.md) → [결합도와 응집도](../content/concepts/coupling-and-cohesion.md) → [의존성 주입](../content/concepts/dependency-injection.md) |
| 허용 범위가 있는 입력과 여러 조건이 얽힌 예약을 어떤 사례로 시험할까? | [동등 분할 테스트](../content/concepts/equivalence-partitioning.md) → [경계값 분석](../content/concepts/boundary-value-analysis.md) → [결정 테이블 테스트](../content/concepts/decision-table-testing.md) |
| 요구가 바뀌었을 때 이전 동작을 지키면서 새 규칙과 실제 사용 흐름을 어떻게 확인할까? | [회귀 테스트](../content/concepts/regression-testing.md) → [리팩터링](../content/concepts/refactoring.md) → [테스트 주도 개발](../content/concepts/test-driven-development.md) → [종단 간 테스트](../content/concepts/end-to-end-testing.md) |

## 인프라·운영 · 8편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 같은 앱을 두 번 띄울 때 운영체제와 파일 중 무엇을 함께 쓸까? | [가상 머신](../content/concepts/virtual-machine.md) → [컨테이너](../content/concepts/container.md) → [컨테이너 이미지와 레이어](../content/concepts/container-image.md) |  |
| 앱과 DB를 함께 실행하고 외부 요청을 앱에 보내려면 역할을 어떻게 나눌까? | [Docker Compose](../content/concepts/docker-compose.md) → [리버스 프록시](../content/concepts/reverse-proxy.md) | [HTTP 요청과 응답](../content/concepts/http-message.md) |
| 서버 관리를 맡겨도 개발자가 확인해야 하는 동작은 무엇일까? | [서버리스 컴퓨팅](../content/concepts/serverless-computing.md) |  |
| 저장이 느려진 시점과 그때 실패한 요청을 어떻게 찾을까? | [메트릭](../content/concepts/metrics.md) → [로그](../content/concepts/logs.md) |  |

## 인공지능·LLM · 44편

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

## 기출로 이어서 설명하기

[제137~140회 문항 색인](exam-topics.md)에서 주제를 고릅니다. 앱의 ‘답안 연습’에서 연결된 개념과 기출을 고른 뒤 공식 문제지를 엽니다. 예를 들어 제140회 1교시 6번을 읽고, 코드가 일치하는 글과 표현이 달라도 뜻이 가까운 글을 함께 찾는 이유를 설명해 보세요. ‘핵심 내용 비교하기’에는 해당 글이 다루는 범위와 연습 예시가 나옵니다. 문제에서 더 요구하는 조건은 공식 문제지와 대조하세요.

[다음 확장 계획](plans/content-expansion.md)에는 200편 이후의 조사 범위와 [출처 검토](content-review.md)·[등록](content-workflow.md) 절차가 있습니다.
