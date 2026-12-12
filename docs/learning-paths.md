# 기초부터 시작하는 IT 학습 순서

처음이라면 **[리스트와 위치 번호](../content/concepts/ordered-list.md)** 를 읽고 본문을 가린 채 “맨 앞에 책을 한 권 넣으면 마지막 책의 위치 번호는 어떻게 바뀔까?”를 설명해 보세요. 이미 코드를 읽을 수 있다면 아래에서 궁금한 질문으로 바로 시작해도 됩니다.

- **매일 한 편씩** 공부할 때는 앱의 ‘오늘’에서 시작합니다. 복습일이 된 개념이 우선입니다. 새 개념은 평가 기록을 기준으로 다음에 공부할 수 있는 글이 많이 늘어나는 순서로 추천하므로 분야가 바뀔 수 있습니다.
- **한 분야를 이어서** 공부할 때는 ‘학습 경로’를 열고 ‘둘러볼 분야’를 고른 뒤 단계를 누릅니다. 다른 분야의 원리를 미리 읽고 ‘학습으로 돌아가기’를 누르면 작성 중인 답을 이어 쓸 수 있습니다. 새 문제를 열거나 새로고침하기 전에 답안을 저장하세요. 아래는 100편을 질문별로 묶은 읽기 순서입니다. 앱의 단계 번호는 선행 관계를 기준으로 정하므로 이 표와 다를 수 있습니다.
- **한 편을 마칠 때** 원리와 사례를 읽고 ‘본문 가리고 회상하기’를 누릅니다. 말로 답하고 ‘핵심 내용 비교하기’로 확인한 뒤 기억 상태를 평가합니다. 글로 답을 저장하는 일은 선택입니다.

## 자료구조·알고리즘 · 16편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 읽은 순서, 서로 다른 책의 수, 책마다 읽은 횟수를 각각 어떻게 기록할까? | [리스트](../content/concepts/ordered-list.md) → [집합](../content/concepts/set.md) → [딕셔너리](../content/concepts/dictionary.md) |
| 같은 순서로 넣어도 실행 취소와 인쇄 대기열은 왜 꺼내는 순서가 다를까? | [스택](../content/concepts/stack.md) → [큐](../content/concepts/queue.md) |
| 명단 절반을 살펴보지 않아도 되는 조건은 무엇일까? | [순차 탐색](../content/concepts/linear-search.md) → [정렬](../content/concepts/sorting.md) → [이진 탐색](../content/concepts/binary-search.md) |
| 책이 열 권에서 십만 권으로 늘면 비교 횟수와 추가 저장 공간은 어떻게 달라질까? | [시간 복잡도](../content/concepts/time-complexity.md) → [공간 복잡도](../content/concepts/space-complexity.md) |
| 책장 중간에 한 권을 끼울 때 뒤의 책을 옮길까, 다음 책을 가리키는 표시를 바꿀까? | [배열](../content/concepts/array.md) → [연결 리스트](../content/concepts/linked-list.md) |
| 서로 다른 두 책이 같은 칸에 배정되면 어떤 정보로 구별할까? | [해시 함수](../content/concepts/hash-function.md) → [해시 충돌](../content/concepts/hash-collision.md) |
| 번호가 연속된 책을 찾을 때 첫 번호까지 내려간 뒤에는 어디를 읽을까? | [트리](../content/concepts/tree.md) → [B 트리 인덱스](../content/concepts/btree-index.md) |

## 데이터베이스 · 17편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 제목이 같은 책 두 권과 각 대출을 어떻게 구분할까? | [테이블](../content/concepts/database-table.md) → [기본 키](../content/concepts/primary-key.md) → [외래 키](../content/concepts/foreign-key.md) |
| 가장 싼 책이 여러 권이면 어떤 한 권을 고를까? | [SQL 조회](../content/concepts/sql-select.md) → [정렬과 개수 제한](../content/concepts/sql-order-limit.md) |
| 무료와 가격 미정을 구분하고 음수 입력을 막으려면? | [행 추가·수정·삭제](../content/concepts/sql-changes.md) → [NULL](../content/concepts/sql-null.md) → [CHECK](../content/concepts/check-constraint.md) |
| 대출이 전혀 없는 회원의 건수가 왜 1로 집계될까? | [조인](../content/concepts/sql-join.md) → [그룹별 집계](../content/concepts/sql-aggregate.md) |
| 제목 인덱스가 있는데도 표를 모두 읽는 이유는 무엇일까? | [인덱스](../content/concepts/database-index.md) → [실행 계획](../content/concepts/query-plan.md) |
| 이체 도중 입금만 실패하면 어느 변경까지 취소할까? | [트랜잭션](../content/concepts/transaction.md) → [ACID](../content/concepts/acid.md) |
| 같은 재고를 두 번 읽을 때 다른 주문의 변경은 언제 보일까? | [잠금](../content/concepts/locking.md) → [MVCC](../content/concepts/mvcc.md) → [격리 수준](../content/concepts/isolation-level.md) |

## 네트워크 · 11편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 도서관 웹 주소에서 서버 주소를 어떻게 찾을까? | [클라이언트와 서버](../content/concepts/client-server.md) → [웹 주소](../content/concepts/web-url.md) → [IP 주소](../content/concepts/ip-address.md) → [DNS](../content/concepts/dns.md) |
| 순서가 바뀌거나 일부 데이터가 사라지면 누가 처리할까? | [TCP](../content/concepts/tcp.md) → [UDP](../content/concepts/udp.md) |
| 책을 읽고 메모를 남길 때 요청과 결과를 어떻게 구분할까? | [HTTP 요청과 응답](../content/concepts/http-message.md) → [메서드](../content/concepts/http-method.md) → [상태 코드](../content/concepts/http-status.md) |
| 표지 파일은 다시 받을 필요가 있을까? 저장 응답을 놓치면 같은 요청을 다시 보내도 될까? | [캐시와 재검증](../content/concepts/http-cache.md) → [멱등성](../content/concepts/http-idempotency.md) |

**세 분야를 연결하는 연습** · 두 번의 독서 기록과 한 번의 저장 요청을 두 번 보낸 경우를 구분해 보세요. 도서 번호만 집합에 담으면 읽은 횟수가 사라집니다. 대출 번호처럼 각 사건을 구별할 키가 필요합니다. 이 앱에서 같은 복습을 다시 보낼 때 어떤 키를 유지하고, 새로 평가할 때 무엇을 바꾸는지 멱등성 글로 확인하세요.

## 컴퓨터 구조·운영체제 · 16편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 한글 한 글자의 번호와 파일에 기록되는 바이트 수는 어떻게 다를까? | [비트와 바이트](../content/concepts/bit-byte.md) → [이진수와 자릿값](../content/concepts/binary-number.md) → [유니코드와 코드 포인트](../content/concepts/unicode.md) → [UTF-8 문자 인코딩](../content/concepts/utf-8.md) |
| 메모에서 고친 글은 왜 저장하기 전에 전원을 끄면 사라질 수 있을까? | [CPU와 명령어 실행](../content/concepts/cpu.md) → [주기억장치와 RAM](../content/concepts/main-memory.md) → [보조기억장치와 파일 저장](../content/concepts/secondary-storage.md) |
| 같은 앱을 두 번 실행하는 것과 한 앱에서 두 작업을 하는 것은 어떻게 다를까? | [프로그램과 프로세스](../content/concepts/process.md) → [스레드와 공유 메모리](../content/concepts/thread.md) |
| 입력을 기다리는 동안 CPU는 어떻게 다른 작업을 이어 갈까? | [프로세스의 실행·준비·대기](../content/concepts/process-state.md) → [문맥 교환](../content/concepts/context-switch.md) |
| 끝난 프로그램의 정보가 왜 프로세스 목록에 남을까? | [부모와 자식 프로세스](../content/concepts/parent-child-process.md) → [좀비 프로세스](../content/concepts/zombie-process.md) |
| 프로그램이 가리킨 주소의 데이터가 아직 메모리에 없으면 어떻게 될까? | [가상 메모리와 주소 변환](../content/concepts/virtual-memory.md) → [페이지 폴트](../content/concepts/page-fault.md) |
| 서로 다른 프로세스가 같은 번호로 다른 파일을 읽을 수 있을까? | [파일 디스크립터](../content/concepts/file-descriptor.md) |

## 소프트웨어 공학 · 8편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 두 사람이 같은 줄을 고쳤다면 어떤 버전들이 필요할까? | [Git 커밋](../content/concepts/git-commit.md) → [Git 브랜치](../content/concepts/git-branch.md) → [병합 충돌](../content/concepts/merge-conflict.md) |
| 지난 배포를 재현하려면 소스 코드 이외에 무엇을 기록해야 할까? | [소프트웨어 형상관리](../content/concepts/software-configuration-management.md) |
| 계산은 맞는데 저장 결과가 틀렸다면 어디까지 함께 검사해야 할까? | [단위 테스트](../content/concepts/unit-test.md) → [통합 테스트](../content/concepts/integration-test.md) |
| 정답을 계산하기 어려울 때 바꿔 볼 입력과 자동으로 점검할 관계는 무엇일까? | [메타모픽 테스트](../content/concepts/metamorphic-testing.md) → [지속적 통합](../content/concepts/continuous-integration.md) |

## 인프라·운영 · 8편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 같은 앱을 두 번 띄울 때 운영체제와 파일 중 무엇을 함께 쓸까? | [가상 머신](../content/concepts/virtual-machine.md) → [컨테이너](../content/concepts/container.md) → [컨테이너 이미지와 레이어](../content/concepts/container-image.md) |
| 앱과 DB를 함께 실행하고 외부 요청을 앱에 보내려면 역할을 어떻게 나눌까? | [Docker Compose](../content/concepts/docker-compose.md) → [리버스 프록시](../content/concepts/reverse-proxy.md) |
| 서버 관리를 맡겨도 개발자가 확인해야 하는 동작은 무엇일까? | [서버리스 컴퓨팅](../content/concepts/serverless-computing.md) |
| 저장이 느려진 시점과 그때 실패한 요청을 어떻게 찾을까? | [메트릭](../content/concepts/metrics.md) → [로그](../content/concepts/logs.md) |

## 인공지능·LLM · 24편

| 설명해 볼 질문 | 읽을 순서 |
| --- | --- |
| 다음 말을 예측하는 규칙은 언제 바뀌고 언제 쓰일까? | [학습과 추론](../content/concepts/training-and-inference.md) → [언어 모델](../content/concepts/language-model.md) |
| 같은 문장이 두 모델에서 차지하는 길이가 왜 다를까? | [토큰화](../content/concepts/tokenization.md) → [다음 토큰의 확률](../content/concepts/next-token-probability.md) → [문맥 창](../content/concepts/context-window.md) |
| 같은 단어라도 앞뒤 문맥에 따라 표현이 어떻게 달라질까? | [임베딩](../content/concepts/embedding.md) → [어텐션](../content/concepts/attention.md) → [트랜스포머](../content/concepts/transformer.md) |
| ‘다시 보내도 될까’라는 질문과 ‘요청 재전송’이라는 제목을 어떻게 연결할까? | [어휘 검색](../content/concepts/lexical-search.md) → [코사인 유사도](../content/concepts/cosine-similarity.md) → [의미 검색](../content/concepts/semantic-search.md) |
| 글을 나누다 조건과 결론이 갈라지면 답변에 어떤 영향이 있을까? | [문서 분할](../content/concepts/document-chunking.md) → [검색 결과 평가](../content/concepts/search-evaluation.md) → [검색 증강 생성(RAG)](../content/concepts/retrieval-augmented-generation.md) |
| 주어진 자료에 중복 저장 조건이 없다면 어떤 답을 요구해야 할까? | [프롬프트 엔지니어링](../content/concepts/prompt-engineering.md) → [언어 모델의 환각](../content/concepts/hallucination.md) |
| 내 컴퓨터에서 실행한 모델도 API로 호출할 수 있을까? | [API 모델과 공개 가중치](../content/concepts/api-and-open-weights.md) → [모델 카드 읽기](../content/concepts/model-card.md) → [양자화](../content/concepts/quantization.md) → [로컬 추론](../content/concepts/local-inference.md) → [추론 서버](../content/concepts/inference-server.md) |
| 응답 일부를 받았을 때 도구가 실행됐는지, 최종 답이 맞는지 어떻게 확인할까? | [스트리밍 응답](../content/concepts/response-streaming.md) → [도구 호출](../content/concepts/tool-calling.md) → [모델 평가](../content/concepts/model-evaluation.md) |

## 기출로 이어서 설명하기

[제137~140회 문항 색인](exam-topics.md)에서 주제를 고릅니다. 앱의 ‘답안 연습’에서 연결된 개념과 기출을 고른 뒤 공식 문제지를 엽니다. 예를 들어 제140회 1교시 6번을 읽고, 코드가 일치하는 글과 표현이 달라도 뜻이 가까운 글을 함께 찾는 이유를 설명해 보세요. ‘핵심 내용 비교하기’에는 해당 글이 다루는 범위와 연습 예시가 나옵니다. 문제에서 더 요구하는 조건은 공식 문제지와 대조하세요.

[다음 확장 계획](plans/content-expansion.md)에는 100편 이후의 조사 범위와 [출처 검토](content-review.md)·[등록](content-workflow.md) 절차가 있습니다.
