# 자격 공부에서 개발 실습으로

2026-12-12에 고른 학습 경로다. [전체 목차](../learning-paths.md)에서 같은 글을 찾아 회상 문제를 풀 수 있다. 아래 순서는 여러 분야를 연결하기 위한 편집 제안이다. 공식 기출 연습은 [정보관리기술사 색인](../exam-topics.md)에서 따로 관리한다.

## 무엇부터 읽을까

| 목표와 근거 | 공식 자료에서 확인한 범위 | 손으로 먼저 풀어 볼 과제 |
| --- | --- | --- |
| [프로그래밍기능사](https://www.q-net.or.kr/crf005.do?id=crf00503s02&jmCd=6921&jmInfoDivCcd=B0) | 필기 프로그래밍 언어, 응용SW기초기술, SQL 활용, 정보시스템 기초기술과 작업형 실기 기초프로그래밍 실무 | 범위의 끝값을 바꿔 반복 횟수와 최종 합을 예측한 뒤 같은 조건으로 표의 행을 골라 본다. |
| [정보처리기사](https://www.q-net.or.kr/crf005.do?id=crf00503s02&jmCd=1320&jmInfoDivCcd=B0) | 필기 소프트웨어설계·개발, 데이터베이스구축, 프로그래밍언어활용, 정보시스템구축관리와 실기 정보처리 실무 | 수강 신청의 입력 조건, 중복 방지 규칙, 재시도 결과를 각각 코드와 표로 설명한다. |
| [정보보안기사](https://www.q-net.or.kr/crf005.do?id=crf00503&jmCd=1325&jmInfoDivCcd=B0) | [한국방송통신전파진흥원 시험과목](https://www.cq.or.kr/qh_quagm01_020.do) 중 정보보안일반, 어플리케이션보안, 정보보안관리 및 법규 등과 실기 정보보안 실무 | 같은 역할의 두 교직원이 서로 다른 반의 신청서를 열 때 필요한 조건과 감사 기록을 정한다. |
| [SQL 개발자(SQLD) 안내서 9쪽](https://www.dataq.or.kr/www/dataq_brochure_2022.pdf#page=9) | 한국데이터산업진흥원 2022년 안내서에서 데이터 모델링의 이해, SQL 기본 및 활용 두 과목을 확인했다. | 같은 학생이 다른 학기에 같은 과목을 다시 신청할 때 중복 판단에 쓸 키를 고른다. |

[종목 개편 안내](https://www.q-net.or.kr/man004.do?ARTL_SEQ=5239328&BOARD_ID=Q001&gSite=Q&id=man00402&notiType=10)에 따라 이전의 정보처리기능사는 2026년 정기 기능사 제1회부터 프로그래밍기능사로 바뀌었다. Q-Net의 프로그래밍기능사와 정보처리기사 페이지에는 2026년 1월 1일~12월 31일, 2027년 1월 1일~2029년 12월 31일 기준이 각각 표시된다. 첨부 기준서의 세부 항목과 기출 대응, 실기 허용 언어는 확인하지 않았다. Python은 실행 연습을 위해 골랐다. 정보보안기사와 SQLD의 최신 세부 기준과 적용 기간도 미확인이다.

## 앱에서 찾는 순서

‘오늘’에서 ‘개념 검색’을 펼치고 아래 검색어를 입력한다. 검색 결과는 관련 글을 찾는 용도로 쓰고, 이어서 공부할 때는 ‘학습 경로’에서 해당 분야를 선택한다. 자격명은 일반 학습용 검색 태그이므로 ‘시험 연결 미확인’으로 표시된다.

| 검색어 | 글 수 | 먼저 읽을 글과 이어 갈 글 |
| --- | ---: | --- |
| 프로그래밍기능사 학습 또는 정보처리기능사 학습 | 12 | [변수와 대입](../../content/concepts/variable-assignment.md) → [반복 범위](../../content/concepts/for-loop-range.md) → [함수](../../content/concepts/function-parameters-return.md) → [클래스](../../content/concepts/class-instance.md) |
| 정보처리기사 학습 | 24 | [조건 분기](../../content/concepts/conditional-branch.md) → [다형성](../../content/concepts/polymorphism.md) → [개체](../../content/concepts/data-entity.md) → [저장점](../../content/concepts/savepoint.md) |
| SQLD 학습 | 6 | [속성](../../content/concepts/entity-attribute.md) → [후보 키](../../content/concepts/candidate-key.md) → [연결 테이블](../../content/concepts/junction-table.md) → [고유 제약](../../content/concepts/unique-constraint.md) |
| 정보보안기사 학습 | 12 | [기밀성](../../content/concepts/confidentiality.md) → [디지털 서명](../../content/concepts/digital-signature.md) → [속성 기반 접근 제어](../../content/concepts/attribute-based-access-control.md) → [로그 마스킹](../../content/concepts/log-redaction.md) |
| Star 실습 또는 스타 실습 | 42 | [모델과 도구 실습](#모델과-도구로-연습하기)과 기존 웹 실습에서 고른다. |

같은 글이 여러 검색어에 포함된다. DB를 처음 배운다면 기존 [테이블](../../content/concepts/database-table.md)과 [기본 키](../../content/concepts/primary-key.md)부터 읽어도 좋다. SQLD 학습 태그는 이번에 추가한 모델링 관련 글에 붙였다. SQL 연습은 기존 [조건 조회](../../content/concepts/sql-select.md) → [조인](../../content/concepts/sql-join.md) → [집계](../../content/concepts/sql-aggregate.md)에서 이어 간다.

## 모델과 도구로 연습하기

2026년 12월 12일 기준으로 새 글 30편을 열 가지 질문에 연결했다. ‘오늘 → 개념 검색’에서 **2026 기술 실습**으로 한꺼번에 찾거나 아래 첫 열의 검색어로 관심 있는 묶음을 찾는다. ‘에이전트 도구 실습’은 지침과 화면 확인 두 묶음이 함께 나온다.

- **모델을 고른다면** 강의 사진과 녹음을 함께 처리할 후보를 고른다. 모델 카드에서 입력 형식, 전체 가중치와 활성 규모를 확인한 뒤 같은 버전으로 첫 출력 시간과 토큰 간격을 비교한다.
- **지식 그래프가 궁금하다면** ‘트리’와 ‘데이터베이스 인덱스’에서 ‘B 트리 인덱스’로 가는 두 선을 그린다. 각 선의 근거를 어디서 찾았고 언제까지 맞는지 덧붙인다.
- **스타에서 본 프로젝트를 찾는다면** ‘스타 실습’, ‘Star 실습’ 또는 ‘monancho/pixel-biosphere’처럼 저장소명을 입력한다. 저장소 하나에 여러 글이 있을 수 있다. 각 글의 출처에서 실제 문서의 확인 범위를 본다.

| 검색어 | 모델 카드 또는 공개 프로젝트 | 읽는 순서 |
| --- | --- | --- |
| 모델 카드 실습 | [Gemma 4](https://huggingface.co/google/gemma-4-E2B) · [DeepSeek V4](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash) · [Qwen4](https://huggingface.co/Qwen/Qwen4-35B-A3B) | [Gemma 4의 입력 형식 선택](../../content/concepts/gemma4-inputs.md) → [DeepSeek V4의 전체·활성 매개변수](../../content/concepts/deepseek-v4-active.md) → [Qwen4의 모델 이름과 구성별 매개변수](../../content/concepts/qwen4-components.md) |
| 추론 실습 | [Transformers](https://github.com/huggingface/transformers) · [llama.cpp](https://github.com/ggml-org/llama.cpp) · [vLLM](https://github.com/vllm-project/vllm) | [Transformers 모델 버전 고정](../../content/concepts/model-revision.md) → [llama.cpp의 입력 처리와 토큰 생성 측정](../../content/concepts/llama-bench-stages.md) → [vLLM 첫 응답 시간과 출력 토큰 간격](../../content/concepts/vllm-stream-latency.md) |
| 시계열 예측 실습 | [TimesFM](https://github.com/google-research/timesfm) | [TimesFM 3.0의 예측 길이와 다변량 입력](../../content/concepts/timesfm-horizon.md) → [예측 시점에 알 수 있는 보조 변수](../../content/concepts/timesfm-covariates.md) → [분위수 예측과 실제 포함률](../../content/concepts/timesfm-quantiles.md) |
| 지식 그래프 실습 | [Obsidian](https://github.com/obsidianmd/obsidian-skills) · [PageIndex](https://github.com/VectifyAI/PageIndex) · [Graphiti](https://github.com/getzep/graphiti) | [Obsidian과 JSON Canvas의 연결 방향](../../content/concepts/json-canvas-edge.md) → [PageIndex의 목차 기반 문서 탐색](../../content/concepts/pageindex-tree.md) → [Graphiti의 시간에 따라 바뀌는 관계](../../content/concepts/graphiti-validity.md) |
| 에이전트 도구 실습 | [Codex](https://github.com/openai/codex) · [Agent Skills](https://github.com/anthropics/skills) · [Claude Code](https://github.com/anthropics/claude-code) | [Codex의 AGENTS.md 적용 범위](../../content/concepts/codex-agents-md.md) → [Agent Skills의 단계별 문서 읽기](../../content/concepts/agent-skill-loading.md) → [Claude Code 스킬의 호출 방식](../../content/concepts/claude-skill-invocation.md) |
| 변경 영향 실습 | [OpenSpec](https://github.com/Fission-AI/OpenSpec) · [Graphify](https://github.com/Graphify-Labs/graphify) · [GitNexus](https://github.com/abhigyanpatwari/GitNexus) | [OpenSpec의 변경 제안과 동작 명세](../../content/concepts/openspec-change.md) → [Graphify 연결의 추출 근거와 추론](../../content/concepts/graphify-evidence.md) → [GitNexus로 호출자와 변경 영향 구분](../../content/concepts/gitnexus-impact.md) |
| 에이전트 도구 실습 | [OpenCode](https://github.com/anomalyco/opencode) · [agent-browser](https://github.com/vercel-labs/agent-browser) · [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) | [OpenCode의 계획과 구현 역할](../../content/concepts/opencode-plan.md) → [agent-browser의 화면 스냅샷과 요소 참조](../../content/concepts/agent-browser-ref.md) → [Chrome DevTools MCP로 느린 동작 구분하기](../../content/concepts/devtools-mcp-trace.md) |
| Python 환경 실습 | [uv](https://github.com/astral-sh/uv) | [uv의 의존성 잠금 파일](../../content/concepts/uv-lockfile.md) → [uv sync와 uv run의 설치 범위](../../content/concepts/uv-environment-sync.md) → [uvx의 독립 실행 환경](../../content/concepts/uvx-tool.md) |
| 데이터 자동화 실습 | [n8n](https://github.com/n8n-io/n8n) | [n8n Split Out으로 목록 펼치기](../../content/concepts/n8n-split-out.md) → [n8n Merge의 위치와 일치 필드](../../content/concepts/n8n-merge-fields.md) → [n8n Aggregate로 항목 모으기](../../content/concepts/n8n-aggregate-items.md) |
| 행성 지도 실습 | [Pixel Biosphere](https://github.com/monancho/pixel-biosphere) | [절차적 지형 생성과 시드](../../content/concepts/procedural-seed.md) → [Web Worker로 지도 타일 준비하기](../../content/concepts/worker-tiles.md) → [WebGPU의 지형과 실시간 효과 분리](../../content/concepts/webgpu-static-dynamic.md) |

공개 스타 416건을 기존 분류 415건과 저장소명으로 대조했다. 기존 분류에 없던 [Pixel Biosphere](https://github.com/monancho/pixel-biosphere)는 시드, 워커, WebGPU 실습으로 연결했다. 이 표의 19개 프로젝트에서 27편을 골랐고 나머지 세 편은 모델 카드 읽기다. 기존 5개 프로젝트까지 합치면 스타 실습은 24개 프로젝트 42편이다. 스타 수는 관심의 단서로만 사용했다. 도입률이나 성능 순위로 해석하지 않는다.

### 도구를 고를 때 사용 통계 읽기

[Stack Overflow Developer Survey 2026의 AI 코딩 도구 문항](https://survey.stackoverflow.co/2026/ai/data/ai-code-agent)에서 ‘지난 1년간 사용’에 응답한 12,255명 중 Claude Code를 고른 사람은 8,030명(65.5%), OpenAI Codex는 3,620명(29.5%)이다. [자료 이용 조건은 ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)이며 원자료 제공자는 Stack Exchange Inc.다.

두 수를 더해 둘 중 하나라도 쓴 사람이 11,650명이라고 해도 될까? 두 도구를 모두 고른 응답자가 있으면 두 번 세게 된다. [집합](../../content/concepts/set.md)과 [표본 편향](../../content/concepts/sampling-bias.md)을 읽고, 중복 응답과 전체 개발자에 대한 일반화를 구분해 보자.

모델 카드와 도구의 동작은 바뀔 수 있다. 예제의 입력과 시간은 설명을 위한 가정이며, 실제 모델 실행이나 도구 설치 없이도 종이에 결과를 예측할 수 있다. 모델을 내려받을 때는 해당 가중치의 이용 조건을 별도로 확인한다. 예를 들어 [TimesFM 3.0 모델 카드](https://huggingface.co/google/timesfm-3.0-pytorch)는 코드와 별도로 가중치에 적용되는 조건을 안내한다.

## Star에서 고른 다섯 가지 실습

공개 Star 416건 중 기존 글에서 다루지 않은 동작을 작은 입력으로 재현할 수 있는 다섯 프로젝트를 골랐다. 링크는 확인 당시 기본 브랜치의 공개 예제·테스트·구현을 가리킨다. 브랜치가 바뀌면 이름과 동작을 다시 대조한다. 아래 과제는 이 교재에서 만든 사례다.

| 볼 파일과 확인할 부분 | 읽는 순서 | 직접 바꿔 볼 입력과 예상 결과 |
| --- | --- | --- |
| [FastAPI · 본문 예제](https://github.com/fastapi/fastapi/blob/master/docs_src/body/tutorial003.py)에서 경로 변수와 모델 인수 | [경로·쿼리](../../content/concepts/api-path-query.md) → [요청 본문](../../content/concepts/api-request-body.md) → [응답 모델](../../content/concepts/api-response-model.md) | 신청 번호 7을 경로에 두고 좌석 수를 본문에 보낸다. 응답 모델에서 내부 메모를 빼고 반환되는 필드를 비교한다. |
| [Zod · 객체 테스트](https://github.com/colinhacks/zod/blob/main/packages/zod/src/v4/classic/tests/object.test.ts)에서 기본 객체와 알 수 없는 키 | [실행 시 검증](../../content/concepts/runtime-validation.md) → [생략과 null](../../content/concepts/optional-nullable.md) → [미등록 키](../../content/concepts/unknown-object-keys.md) | 수량 2를 문자열로 바꿔 보고, 수량을 되돌린 뒤 여분의 키만 넣는다. 값의 오류와 키 정책의 차이를 확인한다. |
| [Protobuf · 주소록](https://github.com/protocolbuffers/protobuf/blob/main/examples/addressbook.proto)에서 Person의 이름·번호 선언 | [필드 번호](../../content/concepts/protobuf-field-number.md) → [값의 존재](../../content/concepts/protobuf-presence.md) → [번호 예약](../../content/concepts/protobuf-reserved.md) | 숫자 0을 명시한 메시지와 값을 넣지 않은 메시지를 비교한다. 예전 필드의 번호를 재사용하면 생기는 모호함도 설명한다. |
| [Node.js · 스트림 테스트](https://github.com/nodejs/node/blob/main/test/parallel/test-stream-pipeline.js)에서 읽기·쓰기 연결과 완료 처리 | [문자 복원](../../content/concepts/stream-decoding.md) → [배압](../../content/concepts/stream-backpressure.md) → [파이프라인](../../content/concepts/stream-pipeline.md) | 한글 한 글자를 두 조각으로 나눠 보내고, 쓰기가 느리거나 중간 변환이 실패할 때 완료를 판단한다. |
| [Svelte · 목록 구현](https://github.com/sveltejs/svelte/blob/main/packages/svelte/src/internal/client/dom/blocks/each.js)에서 항목을 키로 찾는 부분 | [반응형 상태](../../content/concepts/reactive-state.md) → [파생 값](../../content/concepts/derived-state.md) → [목록 키](../../content/concepts/keyed-list.md) | 두 번째 행에서 입력하다 첫 행을 삭제한다. 남는 행의 ID와 입력값, 합계를 함께 확인한다. |

### 같은 프로젝트로 한 단계 더 연습하기

위 예제에서 입력 한 가지를 바꾸고 결과를 먼저 예측한다. 이번에 추가한 글 중 틀린 이유를 설명하는 데 필요한 글을 이어 읽는다.

| 프로젝트 | 바꿀 조건 | 확인할 결과 |
| --- | --- | --- |
| FastAPI | 정상 응답과 404 응답을 브라우저에서 각각 받는다. | [응답 상태](../../content/concepts/fetch-status.md)와 [JSON 해석](../../content/concepts/fetch-json.md) 중 어디에서 실패를 구분할지 설명한다. |
| Zod | 허용된 필드에 없는 내부 항목이 응답에 섞이게 한다. | [부분 일치](../../content/concepts/jest-partial.md)만 검사할 때 통과하는 사례를 만들고 실제 키 목록과 비교한다. |
| Protobuf | 점수가 0인 경우와 필드가 빠진 경우를 화면에 표시한다. | [값의 존재](../../content/concepts/protobuf-presence.md)를 구별할 수 있는 설정에서 두 경우를 먼저 구분한 뒤 [널 병합](../../content/concepts/js-nullish.md)으로 빈 값에만 안내를 붙인다. |
| Node.js | 입력 파일이 비어 있는 경우와 중간 단계가 실패하는 경우를 따로 만든다. | [프로미스의 결과](../../content/concepts/js-promise.md)를 기다리고 [비동기 테스트](../../content/concepts/jest-asynchronous.md)가 거절을 놓치지 않는지 확인한다. |
| Svelte | 행을 한 개 추가한 뒤 그 행의 버튼 안에 있는 그림을 누른다. | [이벤트 대상](../../content/concepts/event-target.md)과 [위임](../../content/concepts/event-delegation.md)을 이용해 행 번호를 찾고 목록 순서가 바뀌어도 같은 항목을 가리키는지 확인한다. |

## 분야를 연결하는 일주일 실습

가상의 수강 신청 서비스를 만든다. 하루에 첫 번째 글을 읽고 답을 말해 본다. 시간이 남으면 화살표 뒤의 글과 연결한다. 매일 전날에 정한 규칙을 한 가지씩 바꿔 결과를 비교한다.

| 일차 | 읽을 글 | 스스로 확인할 결과 |
| --- | --- | --- |
| 1 | [형 변환](../../content/concepts/data-type-conversion.md) → [조건 분기](../../content/concepts/conditional-branch.md) → [경계값](../../content/concepts/boundary-value-analysis.md) | 신청 가능한 좌석은 1~3석이다. 문자열을 정수로 바꾼 뒤 0, 1, 3, 4를 검사하면 가운데 두 값만 통과해야 한다. 빈 문자열은 변환 단계에서 따로 처리한다. |
| 2 | [경로와 쿼리](../../content/concepts/api-path-query.md) → [요청 본문](../../content/concepts/api-request-body.md) → [미등록 키](../../content/concepts/unknown-object-keys.md) | 강의 번호는 경로, 좌석 수는 본문에 둔다. 수량 이름의 오타와 정수 4를 구별해 어느 단계에서 거절할지 적는다. |
| 3 | [후보 키](../../content/concepts/candidate-key.md) → [연결 테이블](../../content/concepts/junction-table.md) → [고유 제약](../../content/concepts/unique-constraint.md) | 같은 강좌의 같은 학기에는 한 번만 신청할 수 있다. 학기가 바뀌면 같은 회원과 강좌의 조합도 허용한다. 아래 표를 직접 만든다. |
| 4 | [HTTP 멱등성](../../content/concepts/http-idempotency.md) → [UPSERT](../../content/concepts/postgres-upsert.md) → [앱의 평가 저장](../../lib/progress.ts) | 좌석 수 2를 두 번 보냈을 때 대입과 덧셈의 결과를 비교한다. 이 앱에서는 같은 요청 ID와 다른 평가가 들어오면 어디에서 충돌을 발견하는가? |
| 5 | [권한 부여](../../content/concepts/authorization.md) → [속성 기반 접근 제어](../../content/concepts/attribute-based-access-control.md) → [응답 모델](../../content/concepts/api-response-model.md) | 담당 강의 신청서만 조회하도록 정한다. 다른 강의의 신청서 접근을 막는 조건과 허용한 응답에서 내부 메모를 빼는 조건을 따로 적는다. |
| 6 | [감사 추적](../../content/concepts/audit-trail.md) → [로그 마스킹](../../content/concepts/log-redaction.md) → [기록 보존](../../content/concepts/log-retention.md) | 신청 수량 정정 이력을 재구성할 최소 항목을 정한다. 가상 사건 ID·시각·결과로 추적할 수 있는지, 입력 본문이 로그에 남지 않는지 확인한다. |
| 7 | [파생 상태](../../content/concepts/derived-state.md) → [목록 키](../../content/concepts/keyed-list.md) → [브라우저 테스트](../../content/concepts/playwright-locator.md) | 첫 신청을 삭제해 합계가 줄어도 다음 신청의 메모가 제자리에 있는지 확인한다. 화면 위치가 달라진 뒤에도 같은 신청을 찾는 방법을 설명한다. |

### 3~4일차에 실행할 SQL

개발용 PostgreSQL의 새 연결에서 아래 문장을 순서대로 실행한다. 강좌 번호는 학기가 바뀌어도 유지된다고 가정한다. 마지막에 트랜잭션을 되돌린다.

```sql
BEGIN;
CREATE TEMP TABLE practice_enrollment (
  member_id integer NOT NULL,
  course_id integer NOT NULL,
  term text NOT NULL,
  seats integer NOT NULL CHECK (seats BETWEEN 1 AND 3),
  UNIQUE (member_id, course_id, term)
);

INSERT INTO practice_enrollment VALUES
  (7, 10, 'spring', 1), (7, 10, 'fall', 1);

INSERT INTO practice_enrollment VALUES (7, 10, 'spring', 2)
ON CONFLICT (member_id, course_id, term)
DO UPDATE SET seats = EXCLUDED.seats;

INSERT INTO practice_enrollment VALUES (7, 10, 'spring', 2)
ON CONFLICT (member_id, course_id, term)
DO UPDATE SET seats = EXCLUDED.seats;

SELECT term, seats FROM practice_enrollment ORDER BY term;
ROLLBACK;
```

가을 1석, 봄 2석으로 두 행이 조회된다. ROLLBACK 뒤에는 임시 표도 사라진다. 두 문장 모두 같은 값으로 수량을 교체했기 때문이다. 만약 두 곳을 모두 `seats = practice_enrollment.seats + EXCLUDED.seats`로 바꾸면 첫 변경에서 봄은 3석이다. 두 번째에는 5석이 되어 CHECK가 거절한다. 오류 뒤에는 ROLLBACK으로 트랜잭션을 끝낸다. 예약 가능한 전체 좌석 수까지 검사하려면 강의별 정원과 동시 신청 규칙도 필요하다.

### 다른 날의 짧은 실습

[문자 복원](../../content/concepts/stream-decoding.md)을 읽고 Node.js에서 다음 코드를 실행한다. 처음 두 바이트로 출력할 수 있는 글자가 있는지 먼저 적어 본다.

```js
const { StringDecoder } = require("node:string_decoder");
const decoder = new StringDecoder("utf8");
const bytes = Buffer.from("김A");
console.log(JSON.stringify(decoder.write(bytes.subarray(0, 2))));
console.log(JSON.stringify(decoder.end(bytes.subarray(2))));
```

첫 출력은 빈 문자열이고 다음 출력은 "김A"다. 원문을 "A한"으로 바꾸면 첫 출력은 "A", 다음 출력은 "한"으로 달라진다. 같은 크기로 나눠도 한 글자가 완성되는 위치가 다르다.
