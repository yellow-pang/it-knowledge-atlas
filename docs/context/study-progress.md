# 개인 학습 서비스 작업 기록

2026-12-12 인수인계 · [비전](../vision.md) · [MVP](../mvp.md) · [디자인](../../DESIGN.md) · [검증 역할](../../AGENTS.md)

**결정한 방향은 C의 단계별 학습 경로와 03 개정 천문도다.** [Storybook 시안](../../preview/README.md)은 main에 있다. 실제 앱에는 개념 검색과 연결 탐색부터 적용했다. 전체 디자인 전환, 시안의 고정 진도와 임시 저장은 포함하지 않았다.

## 2026-12-12 실제 앱 작업

[1·2차 계획](../plans/study-iterations.md)에 따라 로컬 앱에서 검색과 관계 탐색을 검증했다. **#25와 #27은 종료 후보이며 GitHub 이슈 25건은 모두 열려 있다.** [프로젝트 현황판](project-status.html)에서 이슈별 근거와 선행 관계를 볼 수 있다.

- **원격 main**은 [`752f01a`](https://github.com/yellow-pang/it-knowledge-atlas/commit/752f01a6547bcbdd23558071113f3d496d8d853f)까지 커밋 49개, 병합 PR 9건이다. 1·2차 작업이 포함됐고 [#19 push CI](https://github.com/yellow-pang/it-knowledge-atlas/actions/runs/48926795949)에서 단위·콘텐츠·타입·린트·빌드와 테스트 DB 마이그레이션·로그인·복습 검사를 통과했다. 실행 시작부터 완료 갱신까지 95초, DB 통합 단계는 2초였다. 이 버전의 PR 실행 기록은 없어 PR 소요 시간과 비용은 미확인이다.
- **로컬 후속 작업**은 #13 네트워크 개념과 #26 격리 수준 비교표다. 원격 반영과 운영 배포는 하지 않았다.

### 후속 작업 · 네트워크 개념과 격리 수준 비교표

- **#13** 기존 데이터베이스 개념 5개에 [HTTP 메서드의 멱등성](../../content/concepts/http-idempotency.md)을 추가했다. 새 분야는 `network`다. 복습 저장 응답이 사라진 사례로 재전송과 새 평가를 구분한다. 새 글에서 트랜잭션을 관련 개념으로 한 번 참조하며 기존 5개의 관계 12건은 유지한다. [검토 기록](../content-review.md)에 출처와 대조 범위를 남겼으며 6개 모두 독립 검토 전인 `needs_review`다. 천문도 시안은 기존 5개를 유지한다.
- **#26** [트랜잭션 격리 수준](../../content/concepts/isolation-level.md)의 재고 조회 사례에서 Read Committed의 10→9와 Repeatable Read의 10→10을 비교한다. 상세와 연결 대화상자에서 [같은 표](../../app/concepts/[id]/concept-comparison.tsx)를 읽을 수 있다. [비교표](../content-workflow.md#비교표-추가하기)는 본문을 보충하며 검색 대상에서 제외한다.

#### 후속 작업의 로컬 검증

- 개념 파서 테스트 7건, 콘텐츠 검사(개념 6개·출제기준 2개), 변경 파일 린트와 TypeScript 검사를 포함한 앱 빌드를 통과했다.
- 검색 5건에서 HTTP 개념을 제목, 영문 별칭 2개, 태그, 본문으로 각각 찾았다. 트랜잭션의 후속 개념은 4개로 유지되고 HTTP는 관련 개념으로 표시됐다.
- Lightpanda에서 영문 별칭으로 HTTP 개념을 찾아 회상을 펼쳤다. 트랜잭션을 거쳐 격리 수준 표를 읽은 뒤 처음 펼친 HTTP 회상으로 돌아왔다.
- WebKit에서 320·768·1280px 상세와 320px 연결 대화상자의 표를 확인했다. 375px에서 글자를 200%로 키우면 표 안에서 가로로 스크롤해야 한다. 스크롤 안내를 추가했다. 이 크기에서는 방향키로 마지막 열까지 이동해도 표 제목과 격리 수준 이름이 보인다. 삼성 인터넷 실기기에서는 아직 확인하지 않았다.

### 1차 · 보안 패치와 회귀 검사, 개념 검토

| 변경 | 확인한 결과 | 남은 일 |
| --- | --- | --- |
| `3bfb895` · [패키지](../../package.json)와 [잠금 파일](../../package-lock.json) | `next`와 `eslint-config-next`를 16.4.5로 맞췄다. Node.js 24에서 새로 설치한 뒤 첫 빌드와 린트, 로컬 Docker 빌드를 통과했다. | 운영 배포 확인 |
| `d71bb7b` · #19 [CI](../../.github/workflows/ci.yml)와 [통합 검사](../../tests/review.integration.mjs) | 일회용 PostgreSQL 16 마이그레이션과 테스트 계정 로그인을 추가했다. 잘못된 Origin(403)과 미인증(401)을 구분하고 저장·재전송·실패 후 재시도와 시험 화면 조회 전후 이력·예정일 보존을 로컬에서 확인했다. | 실제 PR에서 실행 결과·소요 시간과 실패 단계 식별 가능 여부 확인 |
| `1c6eb4c` · #13 [개념 검토 기록](../content-review.md) | AI가 ACID의 이체 사례를 비롯해 [개념 5건](../../content/concepts/)의 설명·회상 질문·확인 답을 공식 원자료와 대조해 보완했다. ID와 관계를 보존했다. | 모두 `needs_review`다. 독립 검토가 남았다. |

패치 전 Next.js 16.4.3은 첫 빌드에서 `SecurityFatalError`로 중단됐고 재시도 때만 경고와 함께 통과했다. npm 보안 API와 [2026-11-03 공식 공지](https://github.com/vercel/next.js/security/advisories)에서 대조한 중간 위험도 7건의 최소 수정 버전은 [16.4.5](https://github.com/vercel/next.js/releases/tag/v16.4.5)였다. 캐시 관련 4건과 [Edge 쿠키 노출](https://github.com/vercel/next.js/security/advisories/GHSA-f3mh-rxg3-f5g2), [외부 응답 전달](https://github.com/vercel/next.js/security/advisories/GHSA-pc58-hwjq-p385)의 전제는 앱 코드에서 찾지 못했다. [SVG 차단 우회](https://github.com/vercel/next.js/security/advisories/GHSA-7qx7-33qx-rqx2)는 자체 호스팅의 기본 이미지 최적화 경로도 대상이다. 운영 노출 여부는 미확인이다.

### 2차 · 검색과 복귀, 개발 DB 복원, 실기기 준비

검색 확장 `d79b522`, 개발 복원 검사 `1293ddd`, 탐색 근거와 실기기 절차 `ccf9c09`를 차례로 반영했다.

- **#25 [개념 검색](../../app/concept-search.tsx)**은 [제목 전체 → 제목 일부 → 별칭·태그 전체 → 별칭·태그 일부 → 본문](../../lib/concept-search.ts) 순이다. 본문이 일치하면 발췌와 ‘원리와 사례로 이동’을 표시한다. 격리 수준에서 ‘시험 연결 확인 · 공식 자료 3건’을 펼치면 검토 기록을 보고 자료를 새 탭에서 열 수 있다. [연결 기준](../../lib/exams.ts)은 출제기준 버전·영역·개념 연결 또는 문제지·개념 연결이 모두 확인된 경우다. 같은 탭에서 상세로 갔다가 뒤로 가면 검색어와 결과를 복원한다. 검색어는 탭 메모리에만 두며 새 홈에서는 초기화한다.
- **#27 [연결 탐색](../../app/concepts/[id]/connections.tsx)**은 선행·후속, 관련·비교의 방향과 한 대상에 겹치는 관계를 구분한다. [종료 근거](../discovery.md)에서 실제 원본의 ID 5개와 관계 12개 보존을 확인했다. 2차 당시 비교 관계와 고립 개념은 원본에 없어 [합성 단위 테스트](../../tests/concept-relations.test.ts)로만 확인했다.
- **#10 [개발 복원 연습](../../scripts/verify-dev-backup.mjs)**에서 모의 데이터를 별도 PostgreSQL 인스턴스와 볼륨에 복원했다. 복습 이력 2건, 상태 1건, 마이그레이션과 앱의 예정일·학습 현황을 대조했다. 잘린 덤프는 롤백되고 기존 DB 덮어쓰기는 거부됐다. 원본과 정상 복원본이 유지됐다.
- **#12 [삼성 인터넷 확인표](../mobile-check.md)**를 마련했다. 실기기에서 한 손 조작, 한글 키보드, 자동 완성, 세션 만료·연결 끊김 후 재시도와 서로 다른 3일 재방문은 모두 미검증이다.

### 2차 로컬 통합 검증

- 2차 통합본에서 단위 테스트 19건, 격리 PostgreSQL 통합 검사 3건과 콘텐츠·타입·린트 검사, 앱 빌드를 통과했다.
- Lightpanda로 실제 앱에서 [기존 검색 7건](../discovery.md)과 별칭·태그의 전체·부분 일치 4건을 확인했다. 트랜잭션의 후속 4개, 잠금과 MVCC 사이의 중복 제거, 연속 이동 후 처음 펼친 회상으로 복귀하는 동작도 확인했다.
- Playwright WebKit과 로컬 HTTPS에서 320·375·430·741·768·1280px 화면에 가로 넘침이 없었다. 입력 중 네트워크 요청은 0건이었다. 격리 수준의 공식 자료 URL 3개와 본문 이동, 뒤로 가기를 두 번 거쳐 검색어·결과 복원, 새 홈 초기화를 확인했다.
- 평가 저장 후 응답만 유실시킨 상태에서 연결된 개념을 연달아 읽고 돌아와도 펼친 회상이 유지됐다. 같은 내용으로 재시도해 저장 성공을 확인했다. 개발 DB에는 이력 1건과 상태 1건만 남았고 예정일과 평가 시각도 일치했다.

### 다음 작업

1. **#10 운영 데이터 보호**를 우선한다. [제안](../production-deployment.md)은 하루 1회와 스키마 변경 직전 백업, 30일 보관, 허용 손실 24시간이다. 정책은 미확정이다. 운영 작업 승인 후 암호화한 외부 사본을 별도 빈 DB와 볼륨에 복원하고 앱에서 이력과 다음 날짜를 대조한다. #11 재부팅과 #15 개인 초안 저장은 #10 이후에 진행한다.
2. **#19**는 다음 실제 PR에서 DB 준비와 통합 검사 결과, 소요 시간과 실패 단계 식별 여부를 확인한다. **#25·#27**은 [검증 범위](../discovery.md)를 바탕으로 종료 여부를 판단한다.
3. **#12 삼성 인터넷 실기기**에서 #26 표의 확대·읽기와 학습 복귀를 확인한다. **#13 개념 6개와 비교표**는 출처와 대조해 독립 검토한다. #14는 삼성 인터넷에서 막힌 행동을 기준으로 개선 전후를 비교한다. #21의 시험 범위와 #24 경로 추천에는 검토 근거를 남긴다.

## 새 세션 시작 프롬프트

```text
IT Knowledge Atlas의 작업을 이어가자. 로컬 main에서 git status -sb, git worktree list, git log -3을 확인하고 AGENTS.md, docs/context/study-progress.md와 연결된 비전·MVP·디자인 기준을 읽어줘. C의 단계별 경로와 03 개정 천문도로 방향을 정했으니 시안 선정은 반복하지 마.

원격 main 752f01a에는 1·2차 작업이 포함됐고 #19 push CI를 통과했어. 이후 로컬 변경은 #13 HTTP 메서드의 멱등성과 #26 격리 수준 비교표야. #10은 개발 DB 복원까지 확인했고 운영 정책과 외부 사본 복원은 남았어. #19 실제 PR 실행, #12 삼성 인터넷 실기기에서의 학습과 표 확대, #13 개념 6개의 독립 검토도 남아 있어. #25·#27은 종료 후보야. 실제 상태와 새 요청에 맞춰 진행해줘. 시안의 고정 진도와 임시 저장은 앱에 이식하지 마. 기존 인증·복습 일정·API·DB와 사용자 변경을 보존해줘.

독립 작업은 별도 브랜치와 워크트리로 나누고 코드 품질과 학습 경험을 각각 검토하는 에이전트를 활용해줘.
변경된 경로와 필수 검사부터 확인하고 영향 범위나 실패 원인을 더 확인해야 할 때만 검사를 넓혀줘.
앱 동작은 Lightpanda, 화면은 Playwright WebKit으로 확인해줘. 실제 기기·운영 데이터 검증과 구분하고, 결과와 남은 일은 같은 진행 문서에 갱신해줘. 커밋·병합·푸시·PR 생성·이슈 수정·운영 접근·배포는 새 요청이 있을 때만 진행해줘.
```

## 이전 시안 작업의 인수인계

- **현재 소스**는 [학습 화면](../../preview/Atlas.jsx), [검색과 연결](../../preview/ConceptBrowser.jsx), [천문도](../../preview/StarChart.jsx)와 [스타일](../../preview/celestial.css)에 있다. Node.js 24에서 `cd preview` 후 `npm ci`, `npm run storybook` 순으로 실행한다. 로컬 6016 포트에서 Atlas → Design → 03 개정 · 천문도를 연다. `preview/dist`의 보관본은 Git에 포함되지 않는다.
- 시안 반영 전 `871075c`와 시안 포함 소스에서 모두 첫 빌드가 중단됐다. 이후 확인한 원인과 대응 범위는 위에 기록했다.
- **검증 결과**는 Node.js 24에서 `npm test` 14건, `npm run content:check`, `npm run typecheck`, `npm run lint`, 시안 폴더의 `npm run build` 통과다. 시안에는 큰 번들 경고가 있다. WebKit에서 여섯 시안 일괄 전환과 메모 유지, 천문도 평가 후 다음 날짜 표시를 재확인했다. 시안 검증에는 DB 통합 검사와 실제 스마트폰 검증을 포함하지 않았다.
- 이 문서는 수동으로 갱신한다. 작업을 마칠 때 날짜, 이슈, 변경 위치, 검증과 남은 조건을 기록한다. 시안과 실제 앱, 운영 검증을 구분하며 로그인 정보와 개인 기록은 남기지 않는다.

## 어떤 결정을 거쳤나

1. 학습 홈의 A 질문 우선, B 공부 노트, C 단계별 경로를 비교했다. 사용자는 전체 순서와 현재 위치가 보이는 C를 선택했다. PC는 좌측 경로와 우측 학습, 모바일은 경로에서 한 개념으로 진입한다.
2. C의 공통 동작으로 문예지, 그래픽 포스터, 밤하늘, 산행 지도, 픽셀 항해, 모바일 앱을 비교했다. 사용자는 Atlas 이름과 어울리는 03 밤하늘을 선호했다. 03 개정 천문도를 다음 구현의 기준으로 삼았다.
3. 천문도 개정안에서는 발광 효과와 둥근 강조를 줄이고, 별 다섯 곳 중 현재 단계만 강조한다. 학습 화면에서는 회상과 답 비교에 집중한다. 별자리는 이 단원의 추천 순서를 표현한다. 실제 선행 관계는 트랜잭션을 네 개념이 공통으로 참조한다.
4. Storybook은 별도 시안에만 적용했다. 경로 조작은 Lightpanda로, 화면은 Playwright의 WebKit으로 확인했다. 디자인 도구 후보 전체의 비용·라이선스 비교표와 GitHub Star 조사 결과는 별도 기록을 확인하지 못했다. 추가 서비스 연동은 결정하지 않았다.

## 시안 검증 당시의 결과

- 실제 앱에는 기존 개념 상세·회상·복습 저장 기능이 있다. [홈](../../app/page.tsx)은 목록에서 정의를 먼저 보여 준다. 시안의 복습은 정답 단서를 줄이려고 질문부터 제시한다. 기존 개념·복습 기록·API·DB와 운영 배포를 변경하지 않았다.
- 시안은 기존 개념 5건과 가상 진도를 사용한다. 검색, 연결 이동, 책갈피와 답 입력은 브라우저에서만 동작한다. 메모와 평가는 새로고침하면 사라진다. 운영 앱의 백업이나 저장 검증을 대신하지 않는다.
- WebKit에서 320·375·430·741·768·1280px로 확인했다. 초기에 선택 번호의 대비가 낮아 조정했다. 한글 입력 자동 점검에서 노트가 빈 경우가 있어 입력 영역 안의 포커스를 보호했다. 원인을 단정하지 않는다. 변경 뒤 직접 입력, 답 비교, 평가, 다른 개념 이동, 내 노트 재진입을 연속 6회 확인했다. 실제 모바일 한글 키보드는 미검증이다.
- Lightpanda에서 답 확인 → 기억남 → 다음 복습일 → 트랜잭션 격리 수준을 확인했다. Storybook 정적 빌드와 기존 콘텐츠 검사를 통과했다. Storybook의 큰 번들 경고가 있다. 앱 CI에 별도 Storybook 빌드를 추가하지 않았고 운영 Docker 빌드에서 시안을 제외했다.

## 열린 이슈 25건

2026-12-12 GitHub 조회 결과다. 선행 항목은 이슈에 명시된 의존 관계와 운영 순서다. 표의 상태는 이번 작업의 범위이며 원격 이슈를 수정하지 않았다.

| 이슈 | 범위 | 선행 | 진행과 남은 일 |
| --- | --- | --- | --- |
| [#10](https://github.com/yellow-pang/it-knowledge-atlas/issues/10) | 운영 학습 기록 백업 및 복원 검증 | — | 개발 DB 복원 통과 · 운영 정책 확정과 외부 사본 격리 복원 필요 |
| [#11](https://github.com/yellow-pang/it-knowledge-atlas/issues/11) | Mac mini 재부팅 후 서비스 및 데이터 복구 검증 | #10 | 미검증 · 재부팅 전 승인 필요 |
| [#12](https://github.com/yellow-pang/it-knowledge-atlas/issues/12) | 삼성 인터넷 실기기 학습 흐름 및 사용성 검증 | — | 확인표 작성 · 실기기와 서로 다른 3일 재방문 미검증 |
| [#13](https://github.com/yellow-pang/it-knowledge-atlas/issues/13) | 학습 개념 품질 기준과 검토 흐름 정리 | — | 데이터베이스 5건 보완·네트워크 1건 추가 · 6건 모두 `needs_review`, 독립 검토 필요 |
| [#14](https://github.com/yellow-pang/it-knowledge-atlas/issues/14) | 모바일 학습 동선과 화면 정보 위계 개선 | #12 | C 시안만 검증 · 실기기 전후 비교 필요 |
| [#15](https://github.com/yellow-pang/it-knowledge-atlas/issues/15) | 웹과 모바일에서 학습 노트 초안 작성·재편집 | #10 | 시안의 임시 회상 입력만 가능 · 재접속 편집 미구현 |
| [#16](https://github.com/yellow-pang/it-knowledge-atlas/issues/16) | 검토한 초안을 Markdown 원본에 안전하게 게시 | #15, #10 | 이번 작업에서 미착수 |
| [#17](https://github.com/yellow-pang/it-knowledge-atlas/issues/17) | Notion Markdown 내보내기 자료를 검토 가능한 초안으로 가져오기 | #15, #16 | 이번 작업에서 미착수 |
| [#18](https://github.com/yellow-pang/it-knowledge-atlas/issues/18) | 학습 이력 캘린더와 복습 현황 개선 | #10 | 이번 작업에서 미착수 |
| [#19](https://github.com/yellow-pang/it-knowledge-atlas/issues/19) | PR CI에 격리 PostgreSQL 마이그레이션과 핵심 흐름 회귀 검증 추가 | — | 격리 DB 통합 검사 로컬·원격 main push 통과 · 실제 PR 미검증 |
| [#20](https://github.com/yellow-pang/it-knowledge-atlas/issues/20) | 검증된 main 버전의 배포 자동화와 실패 복구 | #10, #11, #19 | 이번 작업에서 미착수 |
| [#21](https://github.com/yellow-pang/it-knowledge-atlas/issues/21) | 정보관리기술사 출제기준별 학습 범위와 취약 영역 | #13 | 이번 작업에서 미착수 |
| [#22](https://github.com/yellow-pang/it-knowledge-atlas/issues/22) | 기술사 답안 목차·키워드 작성과 반복 비교 | #10 | 시안의 일회성 답 비교만 가능 |
| [#23](https://github.com/yellow-pang/it-knowledge-atlas/issues/23) | 개념별 능동 회상 퀴즈와 어려운 항목 재학습 | #13, #10 | 시안에서 답 확인·평가 가능 · 재학습 목록 미구현 |
| [#24](https://github.com/yellow-pang/it-knowledge-atlas/issues/24) | 선행 개념 기반의 설명 가능한 학습 경로 추천 | #13, #21 | 시안은 고정 순서 · 개인화 추천 미구현 |
| [#25](https://github.com/yellow-pang/it-knowledge-atlas/issues/25) | 개념 제목·별칭·본문 검색 | — | 종료 후보 · 제목·본문·별칭·태그, 시험 자료와 검색 복귀 확인 |
| [#26](https://github.com/yellow-pang/it-knowledge-atlas/issues/26) | 개념 비교표와 다이어그램의 표현·모바일 가독성 개선 | #13 | 격리 수준 비교표를 상세·연결 화면에 추가 · 독립 검토와 실기기 확인 필요 |
| [#27](https://github.com/yellow-pang/it-knowledge-atlas/issues/27) | 개념 백링크와 관계 유형별 역방향 탐색 | — | 종료 후보 · 방향·중복·복귀 확인, 비교와 고립은 합성 검사만 통과 |
| [#28](https://github.com/yellow-pang/it-knowledge-atlas/issues/28) | 모바일 PWA의 제한적 오프라인 개념 읽기 | #12 | 이번 작업에서 미착수 |
| [#29](https://github.com/yellow-pang/it-knowledge-atlas/issues/29) | 고정 복습 간격과 FSRS 도입 가치 비교 | #10 | 이번 작업에서 미착수 |
| [#30](https://github.com/yellow-pang/it-knowledge-atlas/issues/30) | 기술사 답안에 대한 근거 기반 AI 피드백 타당성 검토 | #22, #13 | 이번 작업에서 미착수 |
| [#31](https://github.com/yellow-pang/it-knowledge-atlas/issues/31) | 검증된 학습 자료 기반 AI 튜터의 타당성 검토 | #13 | 이번 작업에서 미착수 |
| [#32](https://github.com/yellow-pang/it-knowledge-atlas/issues/32) | 개발·운영 과정의 배움을 학습 노트 초안으로 연결 | #15, #16 | 이번 작업에서 미착수 |
| [#33](https://github.com/yellow-pang/it-knowledge-atlas/issues/33) | GitHub Star를 활용한 IT 학습 후보 추천 타당성 검토 | #15 | 이번 작업에서 미착수 |
| [#34](https://github.com/yellow-pang/it-knowledge-atlas/issues/34) | 직접 작성한 학습 콘텐츠의 라이선스 및 이용 범위 결정 | — | 범위 결정 전 · 기존 라이선스 안내 유지 |
