# 기초부터 시작하는 IT 학습 순서

처음이라면 **[리스트와 위치 번호](../content/concepts/ordered-list.md)** 를 읽고 본문을 가린 채 “맨 앞에 책을 한 권 넣으면 마지막 책의 위치 번호는 어떻게 바뀔까?”를 설명해 보세요. 이미 코드를 읽을 수 있다면 아래에서 궁금한 질문으로 바로 시작해도 됩니다.

- **최근 모델과 도구**는 ‘2026 기술 실습’으로 새 글 30편을 찾거나 [프로젝트별 읽기 순서](plans/applied-learning.md#모델과-도구로-연습하기)에서 고르세요. ‘스타 실습’은 기존 글까지 포함한 42편입니다.
- **자격 공부와 개발을 함께** 하려면 [자격별 추천 순서와 Star 프로젝트 실습](plans/applied-learning.md)을 참고하세요. 앱에서 ‘정보처리기사 학습’, ‘정보보안기사 학습’, ‘프로그래밍기능사 학습’, ‘SQLD 학습’, ‘Star 실습’을 검색하면 해당 연습을 모아 볼 수 있습니다.
- **매일 한 편씩** 공부할 때는 앱의 ‘오늘’에서 시작합니다. 복습일이 된 개념이 우선입니다. 새 개념은 평가 기록을 기준으로 다음에 공부할 수 있는 글이 많이 늘어나는 순서로 추천하므로 분야가 바뀔 수 있습니다.
- **한 질문을 이어서** 공부할 때는 ‘학습 경로’의 ‘둘러볼 분야’에서 분야를 고르고 질문을 펼칩니다. 아래 342개 질문에서 출발해 1,030편을 읽을 수 있습니다. ‘이어 읽기’는 같은 질문의 다음 글을 엽니다.
- **배경지식이 부족하면** 본문 위의 ‘먼저 읽기’에서 아직 평가하지 않은 선행 개념을 고릅니다. 여러 편을 거쳤다면 ‘직전에 읽던 글로’를 누릅니다. 처음 공부하던 글로 돌아가면 작성 중이던 답을 이어 쓸 수 있습니다. 다른 문제를 시작하거나 새로고침하기 전에는 답안을 저장하세요.
- **한 편을 마칠 때** 원리와 사례를 읽고 ‘본문 가리고 회상하기’를 누릅니다. 말로 답하고 ‘핵심 내용 비교하기’로 확인한 뒤 기억 상태를 평가합니다. 글로 답을 저장하는 일은 선택입니다.

단계 번호는 분야별로 매깁니다. B 트리 인덱스를 읽을 때는 데이터베이스 분야의 인덱스도 미리 알아야 합니다. 먼저 필요한 다른 분야의 글은 표의 세 번째 열에서 확인할 수 있습니다.

## 프로그래밍 기초 · 120편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 숫자를 입력하고 대입하면 이름마다 어떤 값과 자료형이 남을까? | [변수와 대입](../content/concepts/variable-assignment.md) → [자료형과 형 변환](../content/concepts/data-type-conversion.md) → [정수의 몫과 나머지](../content/concepts/floor-division-modulo.md) |  |
| 조건을 검사하는 순서와 반복 범위에 따라 어느 문장이 몇 번 실행될까? | [비교 연산과 단락 평가](../content/concepts/short-circuit-evaluation.md) → [조건 분기와 실행 순서](../content/concepts/conditional-branch.md) → [반복문과 range의 범위](../content/concepts/for-loop-range.md) |  |
| 함수를 호출하거나 목록을 복사한 뒤 원래 값은 어떻게 달라질까? | [함수의 매개변수와 반환값](../content/concepts/function-parameters-return.md) → [지역 변수와 이름의 유효 범위](../content/concepts/local-variable-scope.md) → [리스트의 참조와 얕은 복사](../content/concepts/list-aliasing-copy.md) | [리스트와 위치 번호](../content/concepts/ordered-list.md) |
| 같은 메서드를 호출해도 객체에 따라 결과가 다른 이유는 무엇일까? | [클래스와 인스턴스](../content/concepts/class-instance.md) → [상속과 메서드 재정의](../content/concepts/method-overriding.md) → [다형성과 덕 타이핑](../content/concepts/polymorphism.md) |  |
| 줄마다 들쭉날쭉한 연락처를 어떻게 칸별로 나눠 읽을까? | [문자열 슬라이스와 경계](../content/concepts/py-slice.md) → [문자열 양끝 정리](../content/concepts/py-strip.md) → [문자열 분리와 빈 항목](../content/concepts/py-split.md) | [리스트와 위치 번호](../content/concepts/ordered-list.md) |
| 상품 검색과 표시를 위해 문자열을 어떻게 비교하고 바꿀까? | [부분 문자열의 첫 위치](../content/concepts/py-find.md) → [문자열 치환과 횟수 제한](../content/concepts/py-replace.md) → [대소문자를 무시한 문자열 비교](../content/concepts/py-casefold.md) |  |
| 한 목록에 항목을 보태고 빼고 정렬할 때 어떤 값이 남을까? | [리스트 끝에 한 값과 여러 값 넣기](../content/concepts/py-list-growth.md) → [리스트의 값 삭제와 위치 삭제](../content/concepts/py-list-removal.md) → [정렬 기준을 만드는 키 함수](../content/concepts/py-sort-key.md) |  |
| 여러 값의 묶음을 몇 개의 이름에 나눠 담을 수 있을까? | [튜플과 고정된 항목](../content/concepts/py-tuple.md) → [여러 값의 순서대로 풀기](../content/concepts/py-unpack.md) → [나머지 항목을 받는 별표 대입](../content/concepts/py-starred-unpack.md) |  |
| 사전에 항목이 없는 경우와 값이 비어 있는 경우를 어떻게 나눌까? | [사전 조회와 대체 값](../content/concepts/py-dict-get.md) → [사전의 첫 값 등록](../content/concepts/py-dict-setdefault.md) → [사전 항목 순회와 뷰](../content/concepts/py-dict-items.md) | [딕셔너리와 키·값](../content/concepts/dictionary.md) |
| 목록을 순회할 때 번호를 붙이거나 다른 목록과 나란히 읽으려면 어떻게 할까? | [반복 항목에 번호 붙이기](../content/concepts/py-enumerate.md) → [여러 목록의 같은 차례 묶기](../content/concepts/py-zip.md) → [조건을 담은 리스트 컴프리헨션](../content/concepts/py-comprehension.md) |  |
| 함수를 부를 때 어떤 인수를 생략해도 되고 어떤 값이 다음 호출에 남을까? | [위치 인수와 키워드 인수](../content/concepts/py-keyword-argument.md) → [함수 기본값과 생략](../content/concepts/py-default-argument.md) → [변경 가능한 기본 인수의 공유](../content/concepts/py-mutable-default.md) |  |
| 개수가 정해지지 않은 입력과 짧은 계산 규칙을 함수에 어떻게 건넬까? | [가변 위치 인수와 별표 호출](../content/concepts/py-args.md) → [가변 키워드 인수 모으기](../content/concepts/py-kwargs.md) → [람다 식으로 함수 전달하기](../content/concepts/py-lambda.md) | [딕셔너리와 키·값](../content/concepts/dictionary.md) |
| 값을 하나씩 만들고 소비하면 다시 읽을 수 있는 범위가 어떻게 달라질까? | [반복자와 소진](../content/concepts/py-iterator.md) → [제너레이터 함수와 실행 재개](../content/concepts/py-yield.md) → [제너레이터 식과 한 번의 순회](../content/concepts/py-generator-expression.md) |  |
| 입력이 잘못된 상황을 어디에서 알리고 어떤 작업까지 끝내야 할까? | [예외 포착과 실행 범위](../content/concepts/py-except.md) → [예외를 통한 계약 위반 전달](../content/concepts/py-raise.md) → [종료 경로와 정리 작업](../content/concepts/py-finally.md) |  |
| 이름으로 찾은 파일을 어떤 형태로 열고 언제 닫아야 할까? | [경로 조합과 파일명 분해](../content/concepts/py-path.md) → [파일 모드와 문자 인코딩](../content/concepts/py-open-mode.md) → [with 문과 파일 수명](../content/concepts/py-with.md) | [UTF-8 문자 인코딩](../content/concepts/utf-8.md) |
| 파이썬 파일을 실행할 때와 불러올 때 무엇이 달라질까? | [파이썬 모듈](../content/concepts/py-module.md) → [파이썬 직접 실행 조건](../content/concepts/py-main-guard.md) → [파이썬 패키지](../content/concepts/py-package.md) |  |
| 자바스크립트에서 변수의 이름과 값이 같다는 건 무슨 뜻일까? | [const 선언과 객체 변경](../content/concepts/js-const.md) → [자바스크립트 일치 연산](../content/concepts/js-strict-equality.md) → [typeof의 결과와 값의 구분](../content/concepts/js-typeof.md) |  |
| 입력이 빠진 경우와 의도적으로 비워 둔 경우를 어떻게 구별할까? | [Number의 문자열 변환](../content/concepts/js-number-conversion.md) → [널 병합 연산자](../content/concepts/js-nullish.md) → [선택적 연결 연산자](../content/concepts/js-optional-chaining.md) |  |
| 자바스크립트 객체에서 필요한 속성만 읽고 바꿀 때 어떤 값이 남을까? | [객체 구조 분해와 기본값](../content/concepts/js-destructuring.md) → [객체 펼치기와 얕은 복사](../content/concepts/js-object-spread.md) → [객체가 직접 가진 속성 확인](../content/concepts/js-has-own.md) |  |
| 배열의 항목을 바꾸고 고르고 합치는 과정에서 결과 모양은 어떻게 달라질까? | [배열의 항목별 변환](../content/concepts/js-array-map.md) → [조건으로 배열 항목 고르기](../content/concepts/js-array-filter.md) → [배열 누적과 초깃값](../content/concepts/js-array-reduce.md) |  |
| 조건을 만족하는 첫 항목과 존재 여부, 전체 통과 여부를 어떻게 나눌까? | [배열에서 첫 일치 값 찾기](../content/concepts/js-array-find.md) → [배열에서 하나라도 맞는지 검사하기](../content/concepts/js-array-some.md) → [배열의 전체 조건과 빈 입력](../content/concepts/js-array-every.md) | [순차 탐색](../content/concepts/linear-search.md) |
| 키가 숫자나 객체일 때 어떤 자바스크립트 컬렉션에 저장할까? | [Map의 키와 삽입 순서](../content/concepts/js-map-keys.md) → [Set의 중복 판정](../content/concepts/js-set-values.md) → [WeakMap과 객체 수명](../content/concepts/js-weak-map.md) | [딕셔너리와 키·값](../content/concepts/dictionary.md), [집합](../content/concepts/set.md) |
| 함수에 남는 바깥 변수와 호출할 때 정해지는 정보는 어떻게 다를까? | [자바스크립트 클로저](../content/concepts/js-closure.md) → [호출 방식과 this의 결정](../content/concepts/js-this-binding.md) → [함수의 나머지 매개변수](../content/concepts/js-rest.md) |  |
| 비동기 처리 결과는 다음 함수로 어떻게 이어질까? | [프로미스의 대기와 결과 확정](../content/concepts/js-promise.md) → [then의 반환값 연결](../content/concepts/js-promise-then.md) → [catch 이후의 복구와 전파](../content/concepts/js-promise-catch.md) |  |
| 여러 비동기 작업이 끝난 뒤 어떤 성공과 실패를 전달받을까? | [await와 함수의 실행 재개](../content/concepts/js-await.md) → [Promise.all과 전체 성공 조건](../content/concepts/js-promise-all.md) → [모든 작업의 개별 결과 수집](../content/concepts/js-promise-all-settled.md) |  |
| 화면에 보이는 글자와 프로그램이 세거나 비교하는 단위는 어떻게 다를까? | [자바스크립트 문자열 길이 단위](../content/concepts/js-string-length.md) → [문자열의 유니코드 정규화](../content/concepts/js-string-normalize.md) → [정규식 캡처 그룹](../content/concepts/js-regexp-capture.md) |  |
| 큰 정수와 소수의 계산 결과가 예상과 달라지는 이유는 무엇일까? | [큰 정수와 BigInt 산술](../content/concepts/js-bigint.md) → [부동소수점 비교와 허용 오차](../content/concepts/js-float-tolerance.md) → [Math.round의 중간값 처리](../content/concepts/js-math-round.md) |  |
| 자바스크립트에서 배열 순서를 바꾸거나 구간을 떼어 내면 원본에는 무엇이 남을까? | [배열 정렬의 숫자 비교 함수](../content/concepts/js-numeric-sort.md) → [배열 구간의 복사 경계](../content/concepts/js-array-slice.md) → [배열의 구간 교체와 삭제 결과](../content/concepts/js-array-splice.md) | [정렬과 동점 처리](../content/concepts/sorting.md), [리스트와 위치 번호](../content/concepts/ordered-list.md) |
| 자바에서 수를 읽고 계산할 때 어디서 실패를 확인할까? | [자바의 정수 해석과 진법](../content/concepts/java-parse-int.md) → [곱셈의 정수 범위 검사](../content/concepts/java-exact-multiply.md) → [BigDecimal 나눗셈과 자릿수](../content/concepts/java-decimal-division.md) |  |
| 자바 문자열의 비교와 분리, 조립에서 원래 값은 어떻게 남을까? | [문자열 내용과 참조 비교](../content/concepts/java-string-equals.md) → [자바 문자열 분리와 끝의 빈 칸](../content/concepts/java-string-split.md) → [StringBuilder로 문구 조립하기](../content/concepts/java-string-builder.md) |  |
| 두 값이 같은지 판단할 때 null과 해시값, 배열 요소는 어떻게 다룰까? | [null을 허용하는 동등성 비교](../content/concepts/java-objects-equals.md) → [동등성과 해시 코드의 약속](../content/concepts/java-hash-contract.md) → [자바 배열의 내용과 깊은 비교](../content/concepts/java-array-equality.md) |  |
| 목록을 만들 때 크기와 내용, 원본과의 연결을 어떻게 선택할까? | [배열을 공유하는 고정 크기 리스트](../content/concepts/java-arrays-as-list.md) → [변경할 수 없는 리스트 생성](../content/concepts/java-list-of.md) → [변경 시점을 분리하는 리스트 복사](../content/concepts/java-list-copy.md) | [배열](../content/concepts/array.md), [리스트와 위치 번호](../content/concepts/ordered-list.md) |
| 자바 목록의 위치와 값, 순회 범위를 구분해 항목을 지우려면 어떻게 할까? | [정수 리스트의 remove 선택](../content/concepts/java-list-remove.md) → [순회 중 방금 읽은 항목 삭제](../content/concepts/java-iterator-remove.md) → [원본에 연결된 부분 리스트](../content/concepts/java-sub-list.md) | [리스트와 위치 번호](../content/concepts/ordered-list.md) |
| 자바 Map에서 없는 값의 조회와 첫 등록, 기존 값의 집계를 어떻게 나눌까? | [Map의 대체 조회와 null](../content/concepts/java-map-default.md) → [키별 첫 값 계산과 등록](../content/concepts/java-compute-if-absent.md) → [Map에 값을 누적하는 merge](../content/concepts/java-map-merge.md) | [딕셔너리와 키·값](../content/concepts/dictionary.md) |
| 값을 줄 세우는 규칙이 정렬과 중복 판정에 어떤 영향을 미칠까? | [자바 비교 기준의 연결](../content/concepts/java-comparator.md) → [TreeSet의 비교와 중복](../content/concepts/java-tree-set.md) → [열거형 집합의 범위와 순서](../content/concepts/java-enum-set.md) | [정렬과 동점 처리](../content/concepts/sorting.md), [집합](../content/concepts/set.md) |
| 대기열의 앞을 보고 꺼낼 때 순서와 빈 상태를 어떻게 처리할까? | [Queue의 확인과 제거](../content/concepts/java-queue-head.md) → [ArrayDeque의 양끝 연산](../content/concepts/java-array-deque.md) → [PriorityQueue의 머리와 순회](../content/concepts/java-priority-queue.md) | [큐](../content/concepts/queue.md), [우선순위 큐](../content/concepts/priority-queue.md) |
| 자바에서 조회 결과가 없을 때 어떤 계산을 건너뛰고 무엇을 대신 쓸까? | [Optional과 값의 부재](../content/concepts/java-optional.md) → [Optional 안의 값 변환](../content/concepts/java-optional-map.md) → [Optional 기본값의 계산 시점](../content/concepts/java-optional-fallback.md) |  |
| 자바 스트림에서 계산이 시작되는 시점과 통과하는 항목 수를 어떻게 알까? | [스트림 중간 연산과 최종 연산](../content/concepts/java-stream-terminal.md) → [스트림의 중복 제거 시점](../content/concepts/java-stream-distinct.md) → [스트림의 일대다 변환](../content/concepts/java-stream-flat-map.md) |  |
| 항목 여러 개를 문자열이나 키별 집계로 바꾸면 중복과 순서가 어떻게 남을까? | [스트림의 문자열 연결](../content/concepts/java-joining.md) → [키별 항목 묶기](../content/concepts/java-grouping-by.md) → [맵 수집과 중복 키 처리](../content/concepts/java-collect-map.md) |  |
| 자바에서 달력 날짜와 기간, 정확한 시점을 어떻게 구분할까? | [LocalDate와 월말 보정](../content/concepts/java-local-date.md) → [달력 기간의 연·월·일 성분](../content/concepts/java-period.md) → [Instant와 기준 시점의 단위](../content/concepts/java-instant.md) |  |

## 자료구조·알고리즘 · 64편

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
| 연속한 구간의 합과 변화량을 매번 다시 더하지 않고 구하려면 어떻게 할까? | [누적 합](../content/concepts/prefix-sum.md) → [차분 배열과 구간 덧셈](../content/concepts/difference-array.md) → [최대 연속 부분 배열 합](../content/concepts/maximum-subarray.md) |  |
| 조건을 다시 검사하지 않아도 되는 위치를 어떻게 알아낼까? | [양끝에서 만나는 투 포인터](../content/concepts/two-pointers.md) → [합의 상한을 지키는 슬라이딩 윈도우](../content/concepts/sliding-window.md) → [이진 탐색의 하한과 상한](../content/concepts/binary-search-bounds.md) |  |
| 한 차례 순회한 뒤 어떤 자리가 정렬됐다고 말할 수 있을까? | [버블 정렬](../content/concepts/bubble-sort.md) → [선택 정렬](../content/concepts/selection-sort.md) → [삽입 정렬](../content/concepts/insertion-sort.md) |  |
| 두 값을 직접 비교하지 않고 정렬하면 언제 더 빨라질까? | [비교 정렬의 하한](../content/concepts/comparison-sort-bound.md) → [계수 정렬](../content/concepts/counting-sort.md) → [낮은 자리부터 하는 기수 정렬](../content/concepts/radix-sort.md) |  |
| 하나의 값이 바뀌거나 최솟값을 자주 물을 때 어느 구간 정보를 저장할까? | [펜윅 트리](../content/concepts/fenwick-tree.md) → [세그먼트 트리](../content/concepts/segment-tree.md) → [희소 테이블의 구간 최솟값](../content/concepts/sparse-table.md) |  |
| 반복되는 작은 문제의 답을 어떤 순서로 기록해야 다시 사용할 수 있을까? | [메모이제이션](../content/concepts/memoization.md) → [상향식 동적 계획법](../content/concepts/tabulation.md) → [0-1 배낭 문제](../content/concepts/zero-one-knapsack.md) |  |
| 모든 지점을 적은 비용으로 연결할 때 이미 이어진 지점을 어떻게 구별할까? | [서로소 집합 자료구조](../content/concepts/disjoint-set.md) → [크루스칼 최소 신장 트리](../content/concepts/kruskal.md) → [프림 최소 신장 트리](../content/concepts/prim.md) |  |
| 비용에 음수나 0이 있거나 모든 쌍의 거리가 필요하면 어떤 경로 알고리즘을 쓸까? | [벨만·포드 알고리즘](../content/concepts/bellman-ford.md) → [플로이드·워셜 알고리즘](../content/concepts/floyd-warshall.md) → [0-1 너비 우선 탐색](../content/concepts/zero-one-bfs.md) |  |
| 어떤 점과 선을 없애면 연결이 끊기며 방향이 있는 길에서는 무엇이 달라질까? | [그래프의 단절선](../content/concepts/graph-bridge.md) → [그래프의 단절점](../content/concepts/articulation-point.md) → [강한 연결 요소](../content/concepts/strongly-connected-component.md) |  |
| 긴 문자열에서 이미 비교한 글자를 어떻게 다시 활용할까? | [KMP 문자열 탐색](../content/concepts/kmp.md) → [문자열 Z 함수](../content/concepts/z-function.md) → [라빈·카프 문자열 탐색](../content/concepts/rabin-karp.md) |  |
| 나머지와 배수, 제곱을 이용해 정수 계산의 반복을 어떻게 줄일까? | [유클리드 호제법](../content/concepts/euclidean-algorithm.md) → [에라토스테네스의 체](../content/concepts/eratosthenes-sieve.md) → [이진 거듭제곱](../content/concepts/binary-exponentiation.md) | [정수의 몫과 나머지](../content/concepts/floor-division-modulo.md), [이진수와 자릿값](../content/concepts/binary-number.md) |
| 평면 좌표에서 회전 방향과 바깥 경계, 내부 넓이를 어떻게 계산할까? | [세 점의 회전 방향 판정](../content/concepts/point-orientation.md) → [볼록 껍질](../content/concepts/convex-hull.md) → [신발끈 공식과 다각형 넓이](../content/concepts/polygon-area.md) | [조건 분기와 실행 순서](../content/concepts/conditional-branch.md) |

## 데이터베이스 · 99편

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
| 미입력과 0을 구별해 표시하고 두 값이 달라졌는지 어떻게 확인할까? | [COALESCE와 대체값](../content/concepts/sql-coalesce.md) → [NULLIF와 계산 불가능한 비율](../content/concepts/sql-nullif.md) → [NULL을 포함한 값 변경 비교](../content/concepts/sql-distinct-from.md) |  |
| 겹치는 명단과 빠진 명단을 구할 때 중복과 NULL은 어떻게 다룰까? | [INTERSECT와 공통 행](../content/concepts/sql-intersect.md) → [EXCEPT와 누락된 행](../content/concepts/sql-except.md) → [NOT IN과 미정 결과](../content/concepts/sql-not-in.md) |  |
| 표를 조합하거나 한 행마다 조건이 다른 후보를 고를 때 어떤 조인을 쓸까? | [모든 조합을 만드는 교차 조인](../content/concepts/sql-cross-join.md) → [같은 표를 연결하는 자체 조인](../content/concepts/sql-self-join.md) → [행마다 달라지는 LATERAL 조회](../content/concepts/sql-lateral.md) |  |
| 순위와 이전 값, 최근 구간 합계를 계산할 때 정렬 조건은 어떻게 달라질까? | [행 번호와 동점 순위](../content/concepts/sql-window-ranking.md) → [LAG와 직전 관측값](../content/concepts/sql-lag.md) → [윈도 프레임과 이동 합계](../content/concepts/sql-window-frame.md) |  |
| 상세 내역과 여러 소계를 한 번에 얻으려면 집계 기준을 어떻게 정할까? | [필요한 소계만 고르는 GROUPING SETS](../content/concepts/sql-grouping-sets.md) → [계층별 소계를 만드는 ROLLUP](../content/concepts/sql-rollup.md) → [모든 집계 조합을 만드는 CUBE](../content/concepts/sql-cube.md) |  |
| 정확한 수량과 여러 지역의 거래 시각을 어떤 단위로 저장하고 묶을까? | [고정 소수 자릿수와 NUMERIC](../content/concepts/postgres-numeric.md) → [시각과 시간대가 있는 타임스탬프](../content/concepts/postgres-timestamptz.md) → [DATE_TRUNC로 기간 묶기](../content/concepts/postgres-date-trunc.md) |  |
| 여러 값과 문서, 기간을 한 열에 담았을 때 원하는 부분을 어떻게 꺼낼까? | [PostgreSQL 배열과 첨자](../content/concepts/postgres-array.md) → [JSON 필드와 텍스트 추출](../content/concepts/postgres-json-extraction.md) → [범위 자료형과 경계 포함](../content/concepts/postgres-range.md) |  |
| 달력과 순번, 깊이를 모르는 조직의 행을 쿼리로 어떻게 만들까? | [연속 행을 만드는 generate_series](../content/concepts/postgres-generate-series.md) → [함수 결과에 순번을 붙이는 WITH ORDINALITY](../content/concepts/postgres-ordinality.md) → [재귀 CTE와 계층 탐색](../content/concepts/sql-recursive-cte.md) |  |
| 저장할 때 정해지는 번호와 계산 결과를 어떻게 돌려받을까? | [IDENTITY와 자동 번호](../content/concepts/postgres-identity.md) → [생성 열과 계산식](../content/concepts/postgres-generated-column.md) → [변경한 행을 받는 RETURNING](../content/concepts/sql-returning.md) |  |
| 다른 작업이 같은 행을 수정 중이면 기다릴까, 실패할까, 다음 행을 볼까? | [행을 먼저 잠그는 FOR UPDATE](../content/concepts/sql-for-update.md) → [잠금을 기다리지 않는 NOWAIT](../content/concepts/sql-nowait.md) → [잠긴 작업을 건너뛰는 SKIP LOCKED](../content/concepts/sql-skip-locked.md) |  |
| 배열의 원소, 시간 구간, 쌓이는 기록에는 어떤 인덱스가 맞을까요? | [배열 원소를 찾는 GIN 인덱스](../content/concepts/postgres-gin.md) → [구간 겹침을 찾는 GiST 인덱스](../content/concepts/postgres-gist.md) → [블록 범위를 요약하는 BRIN 인덱스](../content/concepts/postgres-brin.md) |  |
| 삭제와 수정이 쌓이면 테이블과 인덱스 공간을 어떻게 관리할까요? | [예전 행 버전을 정리하는 VACUUM](../content/concepts/postgres-vacuum.md) → [테이블을 다시 쓰는 VACUUM FULL](../content/concepts/postgres-vacuum-full.md) → [인덱스를 다시 만드는 REINDEX](../content/concepts/postgres-reindex.md) |  |
| SQLite에서 열에 적은 자료형과 키는 실제 저장 방식에 어떤 영향을 줄까요? | [SQLite의 자료형 선호도](../content/concepts/sqlite-type-affinity.md) → [SQLite STRICT 테이블](../content/concepts/sqlite-strict-table.md) → [SQLite의 행 식별자 ROWID](../content/concepts/sqlite-rowid.md) |  |
| 로컬 사전의 키 구성, 파일 결합, 본문 검색에는 SQLite의 어떤 기능을 쓸까요? | [기본 키로 저장하는 WITHOUT ROWID](../content/concepts/sqlite-without-rowid.md) → [SQLite 파일을 연결하는 ATTACH](../content/concepts/sqlite-attach.md) → [SQLite FTS5 본문 검색](../content/concepts/sqlite-fts5.md) | [역색인과 문서 번호 목록](../content/concepts/inverted-index.md) |
| 여러 날의 분석 파일을 한꺼번에 읽을 때 어떤 파일과 열이 합쳐질까요? | [DuckDB에서 파일 묶음 읽기](../content/concepts/duckdb-file-glob.md) → [경로에 값을 넣는 Hive 파티셔닝](../content/concepts/hive-partitioning.md) → [열 이름으로 맞추는 UNION BY NAME](../content/concepts/duckdb-union-by-name.md) |  |

## 데이터 엔지니어링 · 66편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| CSV를 열 때 쉼표와 숫자, 빈칸을 어떻게 해석할까요? | [CSV의 따옴표와 구분자](../content/concepts/csv-quoting.md) → [가져올 열의 자료형 지정](../content/concepts/csv-column-types.md) → [CSV 결측 표식 지정](../content/concepts/csv-na-markers.md) |  |
| 큰 표를 나눠 읽고 다른 도구에 필요한 열만 넘기려면 어떻게 할까요? | [CSV를 묶음 단위로 읽기](../content/concepts/csv-chunk-reader.md) → [CSV 내보내기와 행 인덱스](../content/concepts/csv-index-export.md) → [Parquet 열 선택 읽기](../content/concepts/parquet-column-projection.md) | [관계형 데이터베이스와 테이블](../content/concepts/database-table.md) |
| 로그의 한 줄, 중첩된 속성, 항목 목록을 어떻게 표로 옮길까요? | [한 줄에 한 값을 담는 JSON Lines](../content/concepts/json-lines.md) → [중첩 JSON을 열로 펼치기](../content/concepts/json-flattening.md) → [목록 원소를 여러 행으로 펼치기](../content/concepts/list-explode.md) |  |
| 한 칸에 합쳐진 값, 불완전한 수치, 모호한 날짜를 어떻게 정제할까요? | [문자열에서 열 추출하기](../content/concepts/series-extract.md) → [숫자 변환 실패 구분하기](../content/concepts/numeric-coercion.md) → [날짜 해석 규칙 지정](../content/concepts/datetime-parsing.md) |  |
| 표의 행 이름과 화면에 보이는 순서가 다르면 어떤 값이 선택될까요? | [행 이름과 위치로 표 선택하기](../content/concepts/dataframe-selection.md) → [기준 목록에 맞춰 행 재배치하기](../content/concepts/dataframe-reindex.md) → [행 이름에 맞춘 열 대입](../content/concepts/pandas-index-alignment.md) | [관계형 데이터베이스와 테이블](../content/concepts/database-table.md) |
| 반복된 기록에서 중복을 찾고 대표 행과 그룹 값을 어떻게 정할까요? | [중복 후보 행 표시하기](../content/concepts/duplicate-detection.md) → [중복 묶음에서 대표 행 고르기](../content/concepts/deduplication-survivor.md) → [그룹 계산 결과를 원래 행에 붙이기](../content/concepts/group-transform.md) | [관계형 데이터베이스와 테이블](../content/concepts/database-table.md) |
| 누락된 관측을 세고 제외하거나 직전 값으로 채우는 기준은 무엇일까요? | [결측 여부를 표시하는 마스크](../content/concepts/pandas-isna.md) → [유효한 값의 개수로 행 고르기](../content/concepts/dropna-threshold.md) → [직전 값으로 빈칸 채우기](../content/concepts/forward-fill-limit.md) |  |
| 관측 사이의 값과 구간 경계를 어떤 기준으로 정할까요? | [관측 간격을 반영하는 선형 보간](../content/concepts/index-interpolation.md) → [정해진 경계로 수치 구간 나누기](../content/concepts/fixed-bin-cut.md) → [관측 수에 맞춰 구간 나누기](../content/concepts/quantile-qcut.md) |  |
| 두 표를 합칠 때 행이 늘거나 사라지거나 엉뚱한 시점이 붙는 이유는 무엇일까요? | [결합 키의 중복 검증](../content/concepts/merge-cardinality.md) → [결합 결과의 출처 표시](../content/concepts/merge-indicator.md) → [관측 시점에 맞는 최근 기록 결합](../content/concepts/asof-join.md) | [개체 관계의 최소·최대 참여 수](../content/concepts/relationship-cardinality.md) |
| 여러 표를 이어 붙이고 행과 열의 모양을 바꿀 때 어떤 키를 남겨야 할까요? | [공통 열을 맞춰 표 이어 붙이기](../content/concepts/concat-tables.md) → [여러 측정 열을 긴 표로 바꾸기](../content/concepts/melt-table.md) → [한 칸에 한 값씩 넓은 표로 바꾸기](../content/concepts/pivot-unique.md) | [관계형 데이터베이스와 테이블](../content/concepts/database-table.md) |
| 요약표에서 집계값, 분류 순서, 소속 미상인 행을 어떻게 다룰까요? | [교차표의 칸마다 집계하기](../content/concepts/pivot-aggregation.md) → [순서가 있는 범주형 데이터](../content/concepts/ordered-category.md) → [분류값이 없는 행까지 집계하기](../content/concepts/groupby-null-key.md) |  |
| 시계열에서 기준 시각을 맞추고 고정 구간과 이동 구간을 어떻게 구별할까요? | [일정한 시간 간격으로 행 맞추기](../content/concepts/as-frequency.md) → [고정 시간 구간별 집계](../content/concepts/time-resampling.md) → [최근 관측을 따라 움직이는 계산 구간](../content/concepts/rolling-window.md) |  |
| 전체의 대표값으로 평균, 중앙값, 최빈값 중 무엇을 골라야 할까요? | [산술평균](../content/concepts/arithmetic-mean.md) → [중앙값](../content/concepts/median-value.md) → [최빈값](../content/concepts/mode-value.md) |  |
| 가장자리와 가운데 절반의 분포를 각각 어떻게 요약할까요? | [최댓값과 최솟값의 차이인 범위](../content/concepts/data-range-width.md) → [표본 분위수](../content/concepts/sample-quantile.md) → [사분위범위](../content/concepts/interquartile-range.md) |  |
| 크기가 다른 묶음과 누적 성장률, 이동 속도는 어떤 평균으로 비교할까요? | [가중평균](../content/concepts/weighted-average.md) → [기하평균](../content/concepts/geometric-mean.md) → [조화평균](../content/concepts/harmonic-mean.md) |  |
| 평균에서 벗어난 정도를 어떻게 계산하고 단위를 어떻게 읽을까요? | [모분산](../content/concepts/population-variance.md) → [표본분산과 자유도 보정](../content/concepts/sample-variance.md) → [표준편차](../content/concepts/standard-deviation.md) |  |
| 두 측정값이 함께 변하는 방향과 관계의 강도를 무엇으로 나타낼까요? | [표본공분산](../content/concepts/sample-covariance.md) → [피어슨 상관계수](../content/concepts/pearson-correlation.md) → [스피어만 순위상관계수](../content/concepts/spearman-correlation.md) |  |
| 표본에서 보인 차이나 변동을 더 큰 집단에 대해 어떻게 판단할까요? | [부트스트랩 재표집](../content/concepts/bootstrap-resampling.md) → [정확 이항검정](../content/concepts/exact-binomial-test.md) → [대응표본 t 검정](../content/concepts/paired-t-test.md) | [확률 표본추출](../content/concepts/probability-sampling.md), [조건부 확률](../content/concepts/conditional-probability.md) |
| 수치의 분포와 기준 이하의 비율을 한눈에 어떻게 읽을까요? | [도수분포를 그리는 히스토그램](../content/concepts/histogram-chart.md) → [경험적 누적분포함수](../content/concepts/empirical-cdf.md) → [상자 수염 그림](../content/concepts/box-whisker-plot.md) |  |
| 두 변수의 관계와 시간에 따른 변화, 배율을 어떻게 그릴까요? | [산점도](../content/concepts/scatter-chart.md) → [순서대로 연결하는 꺾은선그래프](../content/concepts/line-chart.md) → [로그 눈금 축](../content/concepts/logarithmic-axis.md) |  |
| 범주별 크기, 구성비, 두 기준의 교차값을 어떻게 비교할까요? | [가로 막대그래프](../content/concepts/horizontal-bar-chart.md) → [누적 막대그래프](../content/concepts/stacked-bar-chart.md) → [값의 크기를 색으로 나타내는 열지도](../content/concepts/matrix-heatmap.md) |  |
| 여러 글을 한 번에 처리할 때 제목과 평가가 뒤섞이지 않게 하려면요? | [n8n Split Out으로 목록 펼치기](../content/concepts/n8n-split-out.md) → [n8n Merge의 위치와 일치 필드](../content/concepts/n8n-merge-fields.md) → [n8n Aggregate로 항목 모으기](../content/concepts/n8n-aggregate-items.md) |  |

## 네트워크 · 69편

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
| 도메인을 관리하는 쪽과 사용자를 대신해 답을 찾는 쪽은 어떻게 협력할까? | [DNS 영역과 위임](../content/concepts/dns-zone-delegation.md) → [DNS 재귀 조회와 반복 조회](../content/concepts/dns-lookup-modes.md) → [DNS 부정 응답 캐시](../content/concepts/dns-negative-cache.md) |  |
| 웹 주소와 메일 서버를 찾을 때 각각 어떤 DNS 기록을 읽을까? | [DNS 주소 레코드](../content/concepts/dns-address-records.md) → [DNS 별칭 레코드](../content/concepts/dns-canonical-alias.md) → [메일 교환기 레코드](../content/concepts/dns-mail-exchanger.md) |  |
| 서비스 접속 정보를 찾다가 DNS 응답이 너무 커지면 어떻게 받을까? | [DNS 서비스 위치 레코드](../content/concepts/dns-service-record.md) → [EDNS의 UDP 수신 크기 안내](../content/concepts/dns-edns-payload.md) → [DNS 응답의 잘림 표시](../content/concepts/dns-truncated-response.md) |  |
| IPv6 주소는 어떻게 읽고 연결한 네트워크의 범위는 어떻게 알까? | [IPv6 주소의 표준 표기](../content/concepts/ipv6-text-form.md) → [IPv6 링크 로컬 주소](../content/concepts/ipv6-link-local.md) → [IPv6 라우터 광고](../content/concepts/ipv6-router-advertisement.md) |  |
| IPv6에서 새 주소를 쓰고 다음 장치까지 패킷을 보내려면 무엇을 확인할까? | [IPv6 이웃 주소 결정](../content/concepts/ipv6-neighbor-resolution.md) → [IPv6 중복 주소 검사](../content/concepts/ipv6-duplicate-detection.md) → [IPv6 경로 MTU 탐색](../content/concepts/ipv6-path-mtu.md) |  |
| TCP는 어떤 바이트가 빠졌고 언제 다시 보내야 하는지 어떻게 알까? | [TCP 순서 번호와 누적 확인](../content/concepts/tcp-byte-ack.md) → [TCP 선택 확인 응답](../content/concepts/tcp-selective-ack.md) → [TCP 재전송 타이머](../content/concepts/tcp-retransmission-timeout.md) |  |
| TCP 송신자는 언제 전송을 늘리고 어떤 신호를 보고 줄일까? | [TCP 혼잡 윈도](../content/concepts/tcp-congestion-window.md) → [TCP 느린 시작과 혼잡 회피](../content/concepts/tcp-window-growth.md) → [TCP 빠른 재전송](../content/concepts/tcp-fast-retransmit.md) |  |
| 같은 웹 주소에서 자료 형식과 언어, 압축 방식은 어떻게 정할까? | [HTTP 미디어 유형 협상](../content/concepts/http-accept-media.md) → [HTTP 언어 협상](../content/concepts/http-language-choice.md) → [HTTP 본문 압축 협상](../content/concepts/http-content-coding.md) |  |
| 여럿이 한 자원을 편집할 때 HTTP 조건으로 덮어쓰기를 어떻게 줄일까? | [HTTP 강한 검증자와 약한 검증자](../content/concepts/http-validator-strength.md) → [HTTP 버전 조건부 수정](../content/concepts/http-if-match.md) → [HTTP 부재 조건부 생성](../content/concepts/http-create-if-absent.md) |  |
| 파일 일부를 요청하고 버전이 바뀌었을 때 안전하게 이어받으려면 어떻게 할까? | [HTTP 바이트 범위 요청](../content/concepts/http-byte-range.md) → [HTTP 부분 응답과 범위 오류](../content/concepts/http-range-result.md) → [HTTP 버전 조건부 이어받기](../content/concepts/http-if-range.md) |  |
| 여러 사용자가 캐시를 거칠 때 어떤 응답을 얼마나 오래 함께 써도 될까? | [HTTP 응답 나이](../content/concepts/http-response-age.md) → [HTTP 캐시의 표현 구분](../content/concepts/http-response-vary.md) → [HTTP 공유 캐시의 수명 설정](../content/concepts/http-shared-lifetime.md) |  |
| 한 연결로 여러 요청을 처리할 때 응답 대기가 다른 요청에 어떻게 번질까? | [HTTP/2 스트림 다중화](../content/concepts/http2-streams.md) → [TCP 순서 보장에 따른 대기](../content/concepts/tcp-head-of-line.md) → [HTTP/3의 QUIC 스트림](../content/concepts/http3-quic-streams.md) |  |

**세 분야를 연결하는 연습** · 두 번의 독서 기록과 한 번의 저장 요청을 두 번 보낸 경우를 구분해 보세요. 도서 번호만 집합에 담으면 읽은 횟수가 사라집니다. 대출 번호처럼 각 사건을 구별할 키가 필요합니다. 이 앱에서 같은 복습을 다시 보낼 때 어떤 키를 유지하고, 새로 평가할 때 무엇을 바꾸는지 멱등성 글로 확인하세요.

## 웹 개발 · 98편

| 설명해 볼 질문 | 읽을 순서 | 다른 분야의 선행 글 |
| --- | --- | --- |
| 서버는 경로와 본문에서 무엇을 읽고 어떤 필드만 돌려줄까? | [API 경로 매개변수와 쿼리 매개변수](../content/concepts/api-path-query.md) → [API 요청 본문 모델](../content/concepts/api-request-body.md) → [API 응답 모델과 필드 선택](../content/concepts/api-response-model.md) | [웹 주소의 구조](../content/concepts/web-url.md) |
| 입력값이 빠졌거나 모르는 키가 섞였을 때 어떻게 처리할까? | [실행 시 입력 검증](../content/concepts/runtime-validation.md) → [필드 생략과 null](../content/concepts/optional-nullable.md) → [객체의 미등록 키 처리](../content/concepts/unknown-object-keys.md) |  |
| 예전 앱이 저장한 이진 메시지를 새 앱도 같은 뜻으로 읽을 수 있을까? | [프로토콜 버퍼의 필드 번호](../content/concepts/protobuf-field-number.md) → [프로토콜 버퍼에서 값의 존재 확인](../content/concepts/protobuf-presence.md) → [삭제한 필드 번호의 예약](../content/concepts/protobuf-reserved.md) | [비트와 바이트](../content/concepts/bit-byte.md) |
| 긴 파일을 한글이 깨지지 않게 읽고 쓰기 속도와 완료 시점을 어떻게 판단할까? | [스트림 조각과 문자 복원](../content/concepts/stream-decoding.md) → [스트림 배압과 쓰기 속도](../content/concepts/stream-backpressure.md) → [스트림 파이프라인의 완료와 실패](../content/concepts/stream-pipeline.md) | [UTF-8 문자 인코딩](../content/concepts/utf-8.md) |
| 목록의 첫 행을 지우면 합계와 입력 중인 값은 어떻게 될까? | [화면의 반응형 상태](../content/concepts/reactive-state.md) → [원본에서 계산하는 파생 상태](../content/concepts/derived-state.md) → [목록 렌더링과 항목 키](../content/concepts/keyed-list.md) | [리스트와 위치 번호](../content/concepts/ordered-list.md) |
| 페이지에서 제목을 훑고 주요 내용에 바로 가려면 어떤 구조가 필요할까? | [HTML 제목 계층](../content/concepts/html-heading.md) → [페이지의 주요 영역](../content/concepts/html-landmark.md) → [하이퍼링크와 목적지](../content/concepts/html-link.md) → [버튼의 기본 동작](../content/concepts/html-button.md) | [웹 주소의 구조](../content/concepts/web-url.md) |
| 페이지에서 그림을 빼도 사용자가 같은 뜻을 이해하고 동작을 고를 수 있을까? | [정보 이미지의 대체 텍스트](../content/concepts/alt-informative.md) → [장식 이미지와 빈 대체 텍스트](../content/concepts/alt-decorative.md) → [기능 이미지의 접근 가능한 이름](../content/concepts/alt-functional.md) → [차트의 긴 설명](../content/concepts/alt-complex.md) |  |
| 입력 항목의 목적과 선택 범위를 어떻게 알려 줄까? | [레이블과 입력 요소의 연결](../content/concepts/html-label.md) → [관련 입력 묶음과 범례](../content/concepts/html-fieldset.md) → [라디오 버튼의 선택 그룹](../content/concepts/html-radio.md) → [체크박스의 선택과 전송](../content/concepts/html-checkbox.md) |  |
| 폼에서 눈으로 본 값과 실제 전송되는 값은 왜 다를까? | [선택 상자와 옵션 값](../content/concepts/html-select.md) → [비활성 입력과 읽기 전용 입력](../content/concepts/html-disabled.md) → [필수 입력 검증](../content/concepts/html-required.md) → [숫자 입력의 허용 간격](../content/concepts/html-step.md) |  |
| 표의 숫자를 읽거나 키보드로 화면을 이동할 때 현재 위치를 어떻게 알 수 있을까? | [표 제목과 요약](../content/concepts/table-caption.md) → [표의 행 머리글과 열 머리글](../content/concepts/table-headers.md) → [키보드 초점 순서](../content/concepts/keyboard-order.md) → [키보드 초점 표시](../content/concepts/focus-visible.md) |  |
| 같은 글자에 여러 색을 지정하면 무엇이 보일까? | [CSS 선택자와 적용 범위](../content/concepts/css-selector.md) → [스타일 상속](../content/concepts/css-inheritance.md) → [선택자의 명시도](../content/concepts/css-specificity.md) → [CSS 사용자 지정 속성](../content/concepts/css-custom-property.md) |  |
| 너비 300픽셀인 상자가 왜 좁은 화면을 넘을까? | [CSS 박스 모델](../content/concepts/css-box.md) → [상자 너비의 계산 기준](../content/concepts/css-box-sizing.md) → [수직 바깥 여백 상쇄](../content/concepts/css-margin-collapse.md) → [넘친 내용의 표시와 스크롤](../content/concepts/css-overflow.md) |  |
| 한 줄의 여유 공간과 모자란 공간을 자식 요소가 어떻게 나눌까? | [플렉스 주축과 교차축](../content/concepts/flex-direction.md) → [플렉스 항목의 기준 크기](../content/concepts/flex-basis.md) → [여유 공간의 배분](../content/concepts/flex-grow.md) → [부족한 공간의 배분](../content/concepts/flex-shrink.md) |  |
| 격자에서 열의 너비와 카드가 차지할 칸 수를 어떻게 정할까? | [그리드 트랙과 남은 공간](../content/concepts/grid-tracks.md) → [격자 간격과 바깥 여백](../content/concepts/grid-gap.md) → [격자 열의 자동 반복](../content/concepts/grid-repeat.md) → [격자선과 항목 배치](../content/concepts/grid-lines.md) |  |
| 기기 크기와 사용자 설정에 맞게 화면을 어떻게 조정할까? | [모바일 뷰포트 설정](../content/concepts/viewport-meta.md) → [미디어 쿼리와 화면 너비](../content/concepts/media-query.md) → [컨테이너 크기 쿼리](../content/concepts/container-query.md) → [동작 줄이기 환경 설정](../content/concepts/reduced-motion.md) |  |
| 목록의 일부만 찾아 안전하게 화면에 반영하려면 어떻게 할까? | [선택 결과와 정적 목록](../content/concepts/dom-selector-list.md) → [노드의 텍스트 내용](../content/concepts/dom-text.md) → [요소의 클래스 목록](../content/concepts/dom-class-list.md) → [HTML 사용자 정의 데이터](../content/concepts/dom-dataset.md) |  |
| 목록 안의 아이콘을 누르면 어느 요소가 클릭을 처리할까? | [이벤트 전파 순서](../content/concepts/event-propagation.md) → [이벤트 대상과 처리 위치](../content/concepts/event-target.md) → [브라우저 기본 동작 취소](../content/concepts/event-default.md) → [이벤트 위임](../content/concepts/event-delegation.md) |  |
| 입력 오류를 고친 뒤 서버에 보낼 값이 무엇인지 어떻게 확인할까? | [입력값의 유효성 상태](../content/concepts/form-validity.md) → [사용자 정의 입력 오류](../content/concepts/form-custom-error.md) → [제출 버튼을 통한 양식 전송](../content/concepts/form-request-submit.md) → [양식의 전송 항목](../content/concepts/form-entries.md) |  |
| 필터를 바꾼 뒤 뒤로 가기로 이전 목록을 어떻게 되살릴까? | [상대 주소 해석](../content/concepts/url-resolution.md) → [주소의 검색 매개변수](../content/concepts/url-parameters.md) → [탐색 기록 추가와 교체](../content/concepts/history-write.md) → [탐색 기록 이동 이벤트](../content/concepts/history-restore.md) | [웹 주소의 구조](../content/concepts/web-url.md) |
| 요청이 끝났는데도 결과를 표시하지 못하면 어디부터 확인할까? | [브라우저의 요청 구성](../content/concepts/fetch-options.md) → [응답 수신과 HTTP 성공](../content/concepts/fetch-status.md) → [응답 본문의 JSON 해석](../content/concepts/fetch-json.md) → [진행 중인 요청 취소](../content/concepts/fetch-abort.md) | [HTTP 메서드](../content/concepts/http-method.md), [HTTP 요청과 응답](../content/concepts/http-message.md), [HTTP 상태 코드](../content/concepts/http-status.md) |
| 새로 고침과 탭 이동 후에 남아 있어야 하는 값은 무엇일까? | [탭 단위 임시 저장소](../content/concepts/tab-storage.md) → [출처별 로컬 저장소](../content/concepts/origin-storage.md) → [다른 창의 저장소 변경 알림](../content/concepts/storage-event.md) → [브라우저의 구조화 데이터 저장소](../content/concepts/indexed-db.md) | [웹 주소의 구조](../content/concepts/web-url.md) |
| 화면의 움직임과 요소 변화를 매번 직접 읽지 않고 어떻게 알아낼까? | [다음 화면 갱신을 위한 예약](../content/concepts/animation-frame.md) → [요소 크기 관찰](../content/concepts/resize-observer.md) → [화면과 요소의 교차 관찰](../content/concepts/intersection-observer.md) → [문서 구조 변경 관찰](../content/concepts/mutation-observer.md) |  |
| 접힌 설명과 대화 상자, 안내문을 키보드로도 이용하려면 어떻게 할까? | [접고 펼치는 부가 설명](../content/concepts/html-details.md) → [모달 대화 상자](../content/concepts/html-dialog.md) → [비활성 하위 영역](../content/concepts/html-inert.md) → [변경 내용을 알리는 영역](../content/concepts/aria-live.md) |  |
| 화면을 기다린 시간 중 어디에 시간이 걸렸는지 어떻게 측정할까? | [경과 시간용 고해상도 시계](../content/concepts/performance-clock.md) → [작업 구간의 시간 측정](../content/concepts/user-timing.md) → [리소스별 요청 시간](../content/concepts/resource-timing.md) → [성능 기록 구독](../content/concepts/performance-observer.md) |  |
| 작은 화면에서 필요한 이미지만 빨리 보여 주려면 어떻게 할까? | [픽셀 밀도별 그림 후보](../content/concepts/image-density.md) → [표시 너비에 따른 그림 선택](../content/concepts/image-sizes.md) → [화면별 그림 구도 선택](../content/concepts/image-picture.md) → [화면 밖 그림의 지연 로딩](../content/concepts/image-lazy.md) |  |
| 브라우저에서 큰 행성을 다시 만들고 부드럽게 탐색하려면 무엇을 나눠 처리할까요? | [절차적 지형 생성과 시드](../content/concepts/procedural-seed.md) → [Web Worker로 지도 타일 준비하기](../content/concepts/worker-tiles.md) → [WebGPU의 지형과 실시간 효과 분리](../content/concepts/webgpu-static-dynamic.md) | [함수의 매개변수와 반환값](../content/concepts/function-parameters-return.md) |

## 정보보안 · 58편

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
| 보안 활동의 범위와 개선 목표를 조직 안에서 어떻게 설명할까? | [NIST CSF의 여섯 기능](../content/concepts/nist-csf-functions.md) → [현재와 목표 보안 프로파일](../content/concepts/nist-csf-profile.md) → [CSF 위험 관리 티어](../content/concepts/nist-csf-tiers.md) |  |
| 보호할 자산의 우선순위를 정하고 남는 위험과 예외를 어떻게 다룰까? | [정보 자산의 중요도 분류](../content/concepts/security-asset-priority.md) → [보안 위험 대응 계획](../content/concepts/security-risk-response.md) → [보안 정책 예외 관리](../content/concepts/security-policy-exception.md) |  |
| 외부 서비스를 도입하고 사용한 뒤 종료할 때 어떤 보안 책임이 남을까? | [공급업체 중요도 평가](../content/concepts/supplier-security-criticality.md) → [공급망 보안 요구사항](../content/concepts/supplier-security-requirements.md) → [외부 서비스 종료 관리](../content/concepts/supplier-offboarding.md) |  |
| 이상 징후를 사고로 판단하고 대응 순서와 복구 완료를 어떻게 정할까? | [보안 사고 선언 기준](../content/concepts/security-incident-declaration.md) → [보안 사고 분류와 우선순위](../content/concepts/incident-triage.md) → [사고 복구 검증과 종료](../content/concepts/incident-recovery-verification.md) |  |
| 업무 중단의 영향을 평가하고 복구 계획을 어떻게 연습할까? | [업무 영향 분석](../content/concepts/business-impact-analysis.md) → [최대 허용 중단 시간](../content/concepts/maximum-tolerable-downtime.md) → [비상계획의 토의 훈련과 기능 훈련](../content/concepts/contingency-exercises.md) |  |
| 계정의 필요성이 달라지거나 여러 사람이 같은 일을 할 때 권한을 어떻게 관리할까? | [계정 수명 주기 관리](../content/concepts/security-account-lifecycle.md) → [임시 계정과 긴급 계정](../content/concepts/temporary-emergency-account.md) → [공유 계정과 행위 추적](../content/concepts/shared-account-accountability.md) |  |
| 운영 설정을 변경할 때 어떤 기준과 권한, 영향 평가가 필요할까? | [운영 환경의 보안 구성 기준선](../content/concepts/security-baseline-configuration.md) → [변경 전 보안 영향 분석](../content/concepts/security-change-impact.md) → [운영 변경 권한 제한](../content/concepts/security-change-access.md) |  |
| 개인정보를 다루는 서비스에서 이용자의 예측과 선택, 불필요한 연결을 어떻게 고려할까? | [개인정보 처리의 예측 가능성](../content/concepts/privacy-predictability.md) → [개인정보의 세부 관리 가능성](../content/concepts/privacy-manageability.md) → [개인정보의 불필요한 연결 줄이기](../content/concepts/privacy-disassociability.md) |  |
| 배포한 소프트웨어의 구성과 출처, 기본 설정에 어떤 근거를 남길까? | [소프트웨어 자재 명세서](../content/concepts/software-bill-materials.md) → [소프트웨어 배포본의 무결성 확인](../content/concepts/release-integrity-evidence.md) → [소프트웨어의 안전한 기본 설정](../content/concepts/software-secure-defaults.md) |  |
| 통신 자료의 변조 여부와 기밀성을 구분하고 반복되는 메시지를 어떻게 다룰까? | [해시 기반 메시지 인증 코드](../content/concepts/hmac-authentication.md) → [연관 데이터를 포함한 인증 암호화](../content/concepts/authenticated-encryption.md) → [인증 암호화의 논스](../content/concepts/aead-nonce.md) |  |
| 오랫동안 보관할 암호문의 키를 어떻게 분리하고 교체하며 복구할까? | [봉투 암호화](../content/concepts/envelope-encryption.md) → [암호화 키 교체와 기존 자료](../content/concepts/encryption-key-rotation.md) → [암호화 키의 복구와 폐기](../content/concepts/encryption-key-recovery.md) |  |
| 인증서의 발급 경로와 시간, 허용 목적은 각각 어떻게 판단할까? | [인증 경로와 신뢰 기준점](../content/concepts/certificate-trust-anchor.md) → [인증서 유효 기간](../content/concepts/certificate-validity-window.md) → [인증서 키 사용 목적](../content/concepts/certificate-key-purpose.md) |  |

## 컴퓨터 구조·운영체제 · 74편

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
| 터미널에서는 읽히는 파일을 서비스에서 찾지 못하는 이유는 무엇일까? | [절대 경로와 상대 경로](../content/concepts/absolute-relative-path.md) → [프로세스의 작업 디렉터리](../content/concepts/working-directory.md) → [디렉터리 경로 탐색](../content/concepts/path-resolution.md) |
| 이름을 바꾸거나 없앤 뒤에도 같은 파일이라고 판단할 수 있을까? | [아이노드와 파일 식별](../content/concepts/inode-number.md) → [하드 링크](../content/concepts/hard-link.md) → [심볼릭 링크](../content/concepts/symbolic-link.md) |
| 같은 파일을 여는 방법에 따라 왜 다음에 읽는 글자가 달라질까? | [열린 파일 설명과 읽기 위치](../content/concepts/open-file-description.md) → [파일 디스크립터 복제](../content/concepts/descriptor-duplication.md) → [이름이 사라진 열린 파일](../content/concepts/unlinked-open-file.md) |
| 읽기와 쓰기 호출이 끝나면 요청한 양과 저장 결과를 어떻게 확인할까? | [부분 읽기와 파일 끝](../content/concepts/short-read.md) → [부분 쓰기와 남은 구간](../content/concepts/short-write.md) → [파일 동기화와 fsync](../content/concepts/file-fsync.md) |
| 긴 파일의 원하는 부분만 읽을 때 다른 작업의 읽기 위치를 바꾸지 않으려면? | [파일 위치 지정](../content/concepts/file-seek.md) → [위치를 지정한 읽기](../content/concepts/positional-read.md) → [희소 파일과 빈 구간](../content/concepts/sparse-file.md) |
| 데이터를 다 보낸 것 같은데 파이프를 읽는 프로그램이 계속 기다리는 이유는? | [프로세스 사이의 파이프](../content/concepts/unix-pipe.md) → [파이프의 끝과 열린 쓰기 단자](../content/concepts/pipe-eof.md) → [이름 있는 파이프](../content/concepts/named-pipe.md) |
| 여러 연결에서 지금 읽을 수 있는 대상을 어떻게 골라낼까? | [select와 준비된 파일 집합](../content/concepts/select-readiness.md) → [poll의 관심 사건과 결과](../content/concepts/poll-events.md) → [epoll의 수준 알림과 경계 알림](../content/concepts/epoll-trigger.md) |
| 프로그램을 바꿔 실행할 때 메모리와 열린 파일 중 무엇이 이어질까? | [프로세스 복제와 쓰기 시 복사](../content/concepts/fork-copy-on-write.md) → [exec와 실행 이미지 교체](../content/concepts/exec-program-image.md) → [실행 이미지 교체 시 자동 닫기](../content/concepts/close-on-exec.md) |
| 왜 같은 알림을 여러 번 보냈는데도 처리한 횟수는 더 적을까? | [시그널과 처리 동작](../content/concepts/signal-disposition.md) → [시그널 마스크와 보류](../content/concepts/signal-mask.md) → [표준 시그널의 중복 보류](../content/concepts/standard-signal-coalescing.md) |
| 메모리로 연 파일을 고치면 다른 작업과 저장 장치에는 언제 보일까? | [파일의 메모리 매핑](../content/concepts/file-memory-mapping.md) → [파일 매핑의 공유와 전용 방식](../content/concepts/mapping-sharing.md) → [매핑 영역의 동기화](../content/concepts/mapped-sync.md) |
| 앞으로 읽을 범위를 알면 운영체제에 어떤 정보를 줄 수 있을까? | [페이지의 메모리 상주 여부](../content/concepts/page-residency.md) → [매핑 영역의 접근 방식 힌트](../content/concepts/mapping-access-advice.md) → [열린 파일의 읽기 패턴 힌트](../content/concepts/file-access-advice.md) |
| 시간이 조정되거나 기기가 잠들어도 원하는 간격을 재려면 어떤 시계를 쓸까? | [단조 시계](../content/concepts/monotonic-clock.md) → [절전 시간을 포함하는 시계](../content/concepts/suspend-aware-clock.md) → [절대 시각을 기준으로 한 대기](../content/concepts/absolute-wakeup.md) |

## 소프트웨어 공학 · 127편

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
| 작업 중인 수정에서 이번 커밋에 들어갈 부분만 어떻게 고를까? | [작업 트리의 변경 상태](../content/concepts/git-status.md) → [스테이징 영역과 부분 선택](../content/concepts/git-stage.md) → [두 버전 사이의 차이](../content/concepts/git-diff.md) → [추적하지 않을 경로 패턴](../content/concepts/git-ignore.md) |  |
| 고장 난 기능이 어느 변경에서 왜 달라졌는지 어떻게 찾을까? | [경로별 변경 이력](../content/concepts/git-log.md) → [커밋과 과거 파일 확인](../content/concepts/git-show.md) → [줄 단위 변경 출처](../content/concepts/git-blame.md) → [로컬 참조 이동 기록](../content/concepts/git-reflog.md) |  |
| 동료의 커밋을 가져와 내 변경과 합칠 때 이력은 어떻게 달라질까? | [원격 추적 브랜치 갱신](../content/concepts/git-fetch.md) → [브랜치의 공통 조상](../content/concepts/git-merge-base.md) → [빨리 감기 병합](../content/concepts/git-fast-forward.md) → [커밋의 기준점 변경](../content/concepts/git-rebase.md) |  |
| 이미 만든 수정 중 필요한 것만 가져오거나 되돌릴 때 무엇을 남길까? | [특정 커밋의 변경 가져오기](../content/concepts/git-cherry-pick.md) → [이력을 보존하는 변경 취소](../content/concepts/git-revert.md) → [배포 지점의 태그](../content/concepts/git-tag.md) → [특정 버전의 소스 묶음](../content/concepts/git-archive.md) |  |
| 같은 프로젝트에서 팀마다 다른 버전이 설치되는 이유는 무엇일까? | [유의적 버전의 호환 약속](../content/concepts/semver-contract.md) → [의존성 버전 범위](../content/concepts/npm-version-range.md) → [설치 트리를 기록한 잠금 파일](../content/concepts/npm-lockfile.md) → [의존성 경로 추적](../content/concepts/npm-dependency-tree.md) |  |
| 개발할 때는 되는데 배포 환경에서 모듈을 못 찾으면 무엇을 볼까? | [실행 의존성과 개발 의존성](../content/concepts/npm-dependency-types.md) → [호스트와의 호환 조건](../content/concepts/npm-peer.md) → [패키지 실행 스크립트](../content/concepts/npm-scripts.md) → [다중 패키지 작업 공간](../content/concepts/npm-workspaces.md) |  |
| 테스트에서 어떤 차이를 잡아야 실제 회귀를 발견할까? | [동일 참조와 구조 비교](../content/concepts/jest-equality.md) → [부분 조건을 이용한 검증](../content/concepts/jest-partial.md) → [동기 예외 검증](../content/concepts/jest-exceptions.md) → [비동기 완료 검증](../content/concepts/jest-asynchronous.md) |  |
| 테스트를 한꺼번에 실행할 때만 실패하면 어떤 상태를 나눠야 할까? | [테스트 전후의 준비와 정리](../content/concepts/jest-hooks.md) → [표 기반 매개변수 테스트](../content/concepts/jest-cases.md) → [기존 함수의 호출 관찰](../content/concepts/jest-spy.md) → [모의 함수 기록과 구현 초기화](../content/concepts/jest-mock-cleanup.md) |  |
| 자동화한 브라우저 테스트가 간헐적으로 멈추면 무엇을 확인할까? | [사용자 동작 전 준비 검사](../content/concepts/playwright-actionability.md) → [요청에 맞는 응답 기다리기](../content/concepts/playwright-response.md) → [새 창이 열리는 순간 포착](../content/concepts/playwright-popup.md) → [브라우저 테스트 실행 기록](../content/concepts/playwright-trace.md) |  |
| 다른 종류의 객체를 만들 때 생성 절차를 어디까지 감출까? | [팩터리 메서드 패턴](../content/concepts/factory-method.md) → [추상 팩터리 패턴](../content/concepts/abstract-factory.md) → [빌더 패턴](../content/concepts/object-builder.md) → [프로토타입 패턴](../content/concepts/object-prototype.md) |  |
| 객체를 한 겹 감쌌을 때 호출 방식과 역할은 어떻게 달라질까? | [어댑터 패턴](../content/concepts/object-adapter.md) → [퍼사드 패턴](../content/concepts/object-facade.md) → [데코레이터 패턴](../content/concepts/object-decorator.md) → [프록시 패턴](../content/concepts/object-proxy.md) |  |
| 조건이 달라질 때 알고리즘과 실행 순서를 어디에 둘까? | [전략 패턴](../content/concepts/strategy-pattern.md) → [상태 패턴](../content/concepts/state-pattern.md) → [템플릿 메서드 패턴](../content/concepts/template-method.md) → [책임 연쇄 패턴](../content/concepts/chain-responsibility.md) |  |
| 명령의 실행과 알림, 과거 상태의 복구를 어떻게 분리할까? | [커맨드 패턴](../content/concepts/command-pattern.md) → [메멘토 패턴](../content/concepts/memento-pattern.md) → [옵서버 패턴](../content/concepts/observer-pattern.md) → [중재자 패턴](../content/concepts/mediator-pattern.md) |  |
| 복잡한 계산에서 수식의 의도를 어떻게 읽히게 할까? | [변수 추출](../content/concepts/extract-variable.md) → [함수 추출](../content/concepts/extract-function.md) → [변수 분리](../content/concepts/split-variable.md) → [매직 리터럴을 상수로 바꾸기](../content/concepts/replace-magic-literal.md) |  |
| 겹겹이 얽힌 분기에서 정상 경로와 예외를 어떻게 구별할까? | [조건문 분해](../content/concepts/decompose-condition.md) → [보호 절을 이용한 조기 반환](../content/concepts/guard-clauses.md) → [조건식 통합](../content/concepts/consolidate-condition.md) → [조회 함수와 변경 함수 분리](../content/concepts/separate-query-command.md) |  |
| 설계 검토에서 관계와 호출 순서, 배포 위치를 어떤 그림으로 설명할까? | [클래스 다이어그램](../content/concepts/uml-class.md) → [순차 다이어그램](../content/concepts/uml-sequence.md) → [컴포넌트 다이어그램](../content/concepts/uml-component.md) → [배치 다이어그램](../content/concepts/uml-deployment.md) |  |
| 코딩 에이전트가 매번 읽을 규칙과 필요할 때 불러올 작업 절차를 어떻게 나눌까요? | [Codex의 AGENTS.md 적용 범위](../content/concepts/codex-agents-md.md) → [Agent Skills의 단계별 문서 읽기](../content/concepts/agent-skill-loading.md) → [Claude Code 스킬의 호출 방식](../content/concepts/claude-skill-invocation.md) | [문맥 창](../content/concepts/context-window.md) |
| 변경할 요구와 영향을 받을 코드를 어떤 근거로 연결할까요? | [OpenSpec의 변경 제안과 동작 명세](../content/concepts/openspec-change.md) → [Graphify 연결의 추출 근거와 추론](../content/concepts/graphify-evidence.md) → [GitNexus로 호출자와 변경 영향 구분](../content/concepts/gitnexus-impact.md) | [그래프와 방향 간선](../content/concepts/graph.md) |
| 에이전트가 바꾼 화면을 어떤 순서로 확인할까요? | [OpenCode의 계획과 구현 역할](../content/concepts/opencode-plan.md) → [agent-browser의 화면 스냅샷과 요소 참조](../content/concepts/agent-browser-ref.md) → [Chrome DevTools MCP로 느린 동작 구분하기](../content/concepts/devtools-mcp-trace.md) | [모델 컨텍스트 프로토콜](../content/concepts/model-context-protocol.md) |
| Python 실습을 다른 컴퓨터에서 다시 실행하려면 무엇을 맞춰야 할까요? | [uv의 의존성 잠금 파일](../content/concepts/uv-lockfile.md) → [uv sync와 uv run의 설치 범위](../content/concepts/uv-environment-sync.md) → [uvx의 독립 실행 환경](../content/concepts/uvx-tool.md) | [파이썬 모듈](../content/concepts/py-module.md) |

## 인프라·운영 · 86편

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
| Docker가 실행할 명령을 어떻게 정하고 프로그램 종료와 재시작은 어떻게 처리할까? | [Docker 기본 실행 명령](../content/concepts/docker-entry-command.md) → [Docker의 컨테이너 종료 대기](../content/concepts/docker-graceful-stop.md) → [Docker 재시작 정책](../content/concepts/docker-restart-policy.md) |  |
| 컨테이너끼리 연결할 때와 호스트에서 접근할 때 주소는 어떻게 달라질까? | [Docker 사용자 정의 브리지](../content/concepts/docker-user-bridge.md) → [Docker의 컨테이너 이름 해석](../content/concepts/docker-container-dns.md) → [Docker 포트 공개](../content/concepts/docker-published-port.md) | [DNS 이름 조회](../content/concepts/dns.md), [포트 번호](../content/concepts/port-number.md) |
| 컨테이너를 지우거나 멈춘 뒤 어떤 파일이 남아야 할까? | [Docker 관리 볼륨](../content/concepts/docker-managed-volume.md) → [Docker 바인드 마운트](../content/concepts/docker-bind-mount.md) → [Docker 임시 메모리 마운트](../content/concepts/docker-tmpfs-mount.md) |  |
| Kubernetes에서 객체의 이름과 소속, 관리 관계를 어떻게 구분할까? | [Kubernetes 네임스페이스](../content/concepts/kubernetes-namespace.md) → [Kubernetes 레이블과 선택자](../content/concepts/kubernetes-label-selector.md) → [Kubernetes 소유자 참조](../content/concepts/kubernetes-owner-reference.md) |  |
| 한 파드에 여러 컨테이너를 둘 때 시작 순서와 공유 범위를 어떻게 정할까? | [Kubernetes 파드](../content/concepts/kubernetes-pod.md) → [Kubernetes 초기화 컨테이너](../content/concepts/kubernetes-init-container.md) → [Kubernetes 사이드카 컨테이너](../content/concepts/kubernetes-sidecar.md) |  |
| 모든 노드에 둘 프로그램과 고유한 서버, 끝이 있는 작업은 각각 어떻게 관리할까? | [Kubernetes 데몬셋](../content/concepts/kubernetes-daemonset.md) → [Kubernetes 스테이트풀셋](../content/concepts/kubernetes-statefulset.md) → [Kubernetes 잡](../content/concepts/kubernetes-job.md) |  |
| 예약한 작업이 늦거나 이전 실행과 겹치면 Kubernetes는 어떻게 처리할까? | [Kubernetes 크론잡](../content/concepts/kubernetes-cronjob.md) → [크론잡의 동시 실행 정책](../content/concepts/cronjob-concurrency.md) → [크론잡의 지연 시작 기한](../content/concepts/cronjob-start-deadline.md) |  |
| 파드를 배치할 때 보는 자원과 실제 부족해졌을 때의 대응은 어떻게 다를까? | [Kubernetes 자원 요청량](../content/concepts/kubernetes-resource-request.md) → [Kubernetes 자원 사용 한도](../content/concepts/kubernetes-resource-limit.md) → [Kubernetes 파드의 서비스 품질 등급](../content/concepts/kubernetes-pod-qos.md) |  |
| 설정과 민감한 값, 파드 내부의 임시 파일은 어떻게 전달하고 유지할까? | [Kubernetes 설정 맵](../content/concepts/kubernetes-configmap.md) → [Kubernetes 시크릿](../content/concepts/kubernetes-secret.md) → [파드의 임시 공유 볼륨](../content/concepts/kubernetes-emptydir.md) |  |
| 파드를 특정 장비에 두거나 서로 떨어뜨릴 때 어떤 조건을 설정할까? | [Kubernetes 노드 선호도](../content/concepts/kubernetes-node-affinity.md) → [Kubernetes 파드 분산 조건](../content/concepts/kubernetes-pod-anti-affinity.md) → [Kubernetes 테인트와 톨러레이션](../content/concepts/kubernetes-taints.md) |  |
| Kubernetes에서 서비스의 실제 목적지와 외부 요청의 진입 경로는 어디서 확인할까? | [서비스의 엔드포인트슬라이스](../content/concepts/kubernetes-endpoint-slice.md) → [클러스터 IP 없는 서비스](../content/concepts/kubernetes-headless-service.md) → [Kubernetes 인그레스](../content/concepts/kubernetes-ingress.md) |  |
| 감시 지표가 기준을 넘을 때 어떤 경보를 언제 묶어서 알릴까? | [Prometheus 경보 지속 조건](../content/concepts/prometheus-alert-duration.md) → [Alertmanager 알림 묶기](../content/concepts/alertmanager-grouping.md) → [Alertmanager 알림 억제와 일시 중지](../content/concepts/alertmanager-inhibition.md) |  |

## 인공지능·LLM · 136편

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
| 단위가 다른 입력을 비교하려면 어떤 기준으로 크기를 맞출까요? | [특성 표준화](../content/concepts/feature-standardization.md) → [최솟값과 최댓값을 이용한 변환](../content/concepts/min-max-scaling.md) → [중앙값과 사분위범위로 크기 맞추기](../content/concepts/robust-scaling.md) | [표준편차](../content/concepts/standard-deviation.md), [최댓값과 최솟값의 차이인 범위](../content/concepts/data-range-width.md), [사분위범위](../content/concepts/interquartile-range.md) |
| 분류명과 비어 있는 값을 모델의 입력으로 어떻게 변환할까요? | [원핫 인코딩](../content/concepts/one-hot-encoding.md) → [범주를 정수로 부호화하기](../content/concepts/ordinal-encoding.md) → [훈련 통계로 결측값 채우기](../content/concepts/simple-imputation.md) | [순서가 있는 범주형 데이터](../content/concepts/ordered-category.md), [결측 여부를 표시하는 마스크](../content/concepts/pandas-isna.md) |
| 가까운 이웃, 범주별 분포, 선형 점수는 각각 어떻게 분류에 쓰일까요? | [k 최근접 이웃 분류](../content/concepts/knn-classification.md) → [가우시안 나이브 베이즈](../content/concepts/gaussian-naive-bayes.md) → [이진 로지스틱 회귀](../content/concepts/logistic-regression.md) |  |
| 분류 경계가 소수의 훈련 사례에 지나치게 맞춰지는 일을 어떻게 줄일까요? | [서포트 벡터 분류기와 마진](../content/concepts/support-vector-classifier.md) → [가우시안 RBF 커널](../content/concepts/rbf-kernel.md) → [결정 트리의 지니 불순도](../content/concepts/decision-tree-gini.md) → [결정 트리의 잎 노드 최소 표본 수](../content/concepts/tree-min-leaf.md) |  |
| 여러 결정 트리의 의견을 모으거나 차례로 보완하면 무엇이 달라질까요? | [복원 표집으로 예측을 모으는 배깅](../content/concepts/bootstrap-aggregation.md) → [랜덤 포레스트 분류기](../content/concepts/random-forest-classifier.md) → [경사 부스팅 트리](../content/concepts/gradient-boosting-trees.md) | [부트스트랩 재표집](../content/concepts/bootstrap-resampling.md) |
| 선형 회귀에서 계수를 줄이거나 일부를 없애는 기준은 어떻게 다를까요? | [릿지 회귀](../content/concepts/ridge-regression.md) → [라쏘 회귀](../content/concepts/lasso-regression.md) → [엘라스틱넷 회귀](../content/concepts/elastic-net-regression.md) |  |
| 새로운 자료를 예측하는 상황에 맞춰 검증 대상을 어떻게 나눌까요? | [K겹 교차 검증](../content/concepts/k-fold-cross-validation.md) → [범주 비율을 고려한 층화 교차 검증](../content/concepts/stratified-k-fold.md) → [그룹이 겹치지 않는 교차 검증](../content/concepts/group-k-fold.md) → [과거에서 미래로 검증 구간 옮기기](../content/concepts/time-series-split.md) |  |
| 전처리와 모델 설정을 자료 누수 없이 어떻게 비교할까요? | [전처리와 모델을 묶는 파이프라인](../content/concepts/estimator-pipeline.md) → [후보 조합을 모두 비교하는 그리드 탐색](../content/concepts/grid-search-cv.md) → [정해진 횟수로 설정을 뽑는 무작위 탐색](../content/concepts/randomized-search-cv.md) |  |
| 드문 양성을 찾는 분류기의 판정 결과와 정렬 능력을 어떻게 구분해 평가할까요? | [정밀도와 재현율을 결합하는 F1 점수](../content/concepts/f1-score.md) → [균형 정확도](../content/concepts/balanced-accuracy.md) → [ROC 곡선 아래 면적](../content/concepts/roc-auc.md) → [양성 순위를 평가하는 평균 정밀도](../content/concepts/average-precision.md) | [조화평균](../content/concepts/harmonic-mean.md) |
| 예측 확률의 확신과 실제 발생 빈도가 맞는지 어떻게 평가할까요? | [이진 로그 손실](../content/concepts/binary-log-loss.md) → [이진 브라이어 점수](../content/concepts/binary-brier-score.md) → [예측 확률의 보정 곡선](../content/concepts/calibration-curve.md) |  |
| 입력의 차원을 줄이거나 예측에 기여하는 열을 조사할 때 무엇을 확인할까요? | [주성분 분석](../content/concepts/principal-component-analysis.md) → [주성분의 설명 분산 비율](../content/concepts/explained-variance-ratio.md) → [열을 섞어 재는 특성 중요도](../content/concepts/permutation-importance.md) | [모분산](../content/concepts/population-variance.md) |
| 모델 이름만 보고 입력 종류와 실행 규모를 판단해도 될까요? | [Gemma 4의 입력 형식 선택](../content/concepts/gemma4-inputs.md) → [DeepSeek V4의 전체·활성 매개변수](../content/concepts/deepseek-v4-active.md) → [Qwen4의 모델 이름과 구성별 매개변수](../content/concepts/qwen4-components.md) |  |
| 같은 모델을 다시 실행했는데 응답 속도가 달라진 이유를 어떻게 찾을까요? | [Transformers 모델 버전 고정](../content/concepts/model-revision.md) → [llama.cpp의 입력 처리와 토큰 생성 측정](../content/concepts/llama-bench-stages.md) → [vLLM 첫 응답 시간과 출력 토큰 간격](../content/concepts/vllm-stream-latency.md) | [Git 커밋](../content/concepts/git-commit.md) |
| 방문자 수를 예측할 때 어떤 정보를 쓰고 결과를 어떻게 점검할까요? | [TimesFM 3.0의 예측 길이와 다변량 입력](../content/concepts/timesfm-horizon.md) → [예측 시점에 알 수 있는 보조 변수](../content/concepts/timesfm-covariates.md) → [분위수 예측과 실제 포함률](../content/concepts/timesfm-quantiles.md) | [표본 분위수](../content/concepts/sample-quantile.md) |
| 노트를 이어 읽을 때 연결 방향, 원문 위치, 유효 기간을 어떻게 남길까요? | [Obsidian과 JSON Canvas의 연결 방향](../content/concepts/json-canvas-edge.md) → [PageIndex의 목차 기반 문서 탐색](../content/concepts/pageindex-tree.md) → [Graphiti의 시간에 따라 바뀌는 관계](../content/concepts/graphiti-validity.md) | [그래프와 방향 간선](../content/concepts/graph.md) · [트리](../content/concepts/tree.md) |

## IT 전략·관리 · 33편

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
| 스프린트 도중 요구가 바뀌면 누가 어떤 결정을 맡을까? | [제품 책임자](../content/concepts/scrum-owner.md) → [스크럼 개발자의 책무](../content/concepts/scrum-developers.md) → [스크럼 마스터](../content/concepts/scrum-master.md) → [스프린트 백로그](../content/concepts/sprint-backlog.md) |
| 같은 팀이 계획과 결과, 일하는 방법을 언제 점검할까? | [스프린트 계획 회의](../content/concepts/sprint-planning.md) → [데일리 스크럼](../content/concepts/daily-scrum.md) → [스프린트 리뷰](../content/concepts/sprint-review.md) → [스프린트 회고](../content/concepts/sprint-retrospective.md) |

## 기출로 이어서 설명하기

[제137~140회 문항 색인](exam-topics.md)에서 주제를 고릅니다. 앱의 ‘답안 연습’에서 분야를 선택하고 연결된 개념과 기출을 고른 뒤 공식 문제지를 엽니다. 예를 들어 제140회 1교시 6번을 읽고, 코드가 일치하는 글과 표현이 달라도 뜻이 가까운 글을 함께 찾는 이유를 설명해 보세요. ‘핵심 내용 비교하기’에는 해당 글이 다루는 범위와 연습 예시가 나옵니다. 문제에서 더 요구하는 조건은 공식 문제지와 대조하세요.

[자료 확장 계획](plans/content-expansion.md)에는 1,030편의 조사 범위와 [출처 검토](content-review.md)·[등록](content-workflow.md) 절차가 있습니다.
