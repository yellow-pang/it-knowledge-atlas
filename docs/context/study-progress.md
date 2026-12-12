# 개인 학습 서비스 작업 기록

2026-12-12 인수인계 · [비전](../vision.md) · [MVP](../mvp.md) · [디자인](../../DESIGN.md) · [검증 역할](../../AGENTS.md)

**결정한 방향은 C의 단계별 학습 경로와 03 개정 천문도다.** [Storybook 시안](../../preview/README.md)은 main에 있다. 실제 앱에는 개념 검색과 연결 탐색부터 적용했다. 전체 디자인 전환, 시안의 고정 진도와 임시 저장은 포함하지 않았다.

## 2026-12-12 실제 앱 작업

**#25와 #27은 로컬 `main`에 통합했다.** 두 브랜치가 모두 `9cd7d64`를 가리켜 공통으로 수정한 [개념 상세](../../app/concepts/[id]/page.tsx)는 공통 원본을 기준으로 합쳤다. 코드·테스트·스타일 11개 파일이 검증본과 일치함을 확인하고 두 기능 워크트리와 로컬 브랜치를 삭제했다. 푸시·PR·이슈 수정·배포는 하지 않았다.

| 이슈와 구현 | 확인 방법과 남은 범위 |
| --- | --- |
| [#25](https://github.com/yellow-pang/it-knowledge-atlas/issues/25) · [검색](../../app/concept-search.tsx) | 홈의 **개념 검색**에서 제목 전체 → 제목 일부 → 본문 순으로 찾는다. 같은 순위는 ID 순이다. `lib/concept-search.ts`와 `app/concept-search.tsx`에서 한글 정규화, 영문 대소문자와 연속 공백 처리, 일치 필드·본문 발췌를 확인한다. 본문 일치는 ‘원리와 사례’로 열린다. 검색어는 저장하지 않아 상세에서 브라우저 뒤로 가기를 하면 WebKit에서 초기화됐다. 별칭·태그 원본과 검색 결과의 시험 연결 상태·공식 자료 이동은 남았다. |
| [#27](https://github.com/yellow-pang/it-knowledge-atlas/issues/27) · [연결 탐색](../../app/concepts/[id]/connections.tsx) | 상세의 **연결된 개념 보기**에서 선행과 후속, 관련·비교의 참조 방향을 구분한다. `lib/concept-relations.ts`가 원본을 읽어 한 대상의 여러 의미를 보존한다. `app/concepts/[id]/connections.tsx`에서 여러 개념을 읽어도 돌아가기로 첫 학습을 이어간다. 회상·평가로 바로 이동할 수 있고, 출처와 전체 학습은 새 탭에서 연다. 비교 관계는 합성 사례로만 확인했다. |

### 첫 빌드와 보안 대응

- 운영 환경 파일을 제외한 임시 복사본에서 Node.js 24.20.0으로 재현했다. Next.js 16.4.3은 컴파일·타입 검사·정적 페이지 6개 생성 뒤 `SecurityFatalError`로 종료했다. 설치본의 `next/dist/esm/lib/upgrade/nudge.js`에서 에이전트의 동일 명령에 5분 이내 한 번의 재시도를 허용한다. 다시 빌드하자 경고와 함께 통과했다. 취약점은 남는다.
- npm 보안 API와 [Next.js 공식 공지](https://github.com/vercel/next.js/security/advisories)의 2026-11-03 중간 위험도 7건이 일치했다. 16.4.3은 모두 영향 버전이다. 캐시 관련 4건, [Edge 쿠키 노출](https://github.com/vercel/next.js/security/advisories/GHSA-f3mh-rxg3-f5g2), [외부 응답 전달](https://github.com/vercel/next.js/security/advisories/GHSA-pc58-hwjq-p385)의 전제는 앱 코드에서 찾지 못했다. [SVG 차단 우회](https://github.com/vercel/next.js/security/advisories/GHSA-7qx7-33qx-rqx2)는 자체 호스팅의 기본 이미지 최적화 경로도 대상이다. 운영 노출 여부는 미확인이다.
- 7건의 최소 수정 버전은 [16.4.5](https://github.com/vercel/next.js/releases/tag/v16.4.5)다. 별도 임시 복사본에서만 `next`와 `eslint-config-next`를 16.4.5로 맞춰 첫 빌드와 린트를 통과했다. 저장소의 패키지·잠금 파일은 유지했다. 배포 전 보안 패치 적용과 잠금 파일 검토, 깨끗한 CI·Docker 빌드 및 패치 버전의 인증·복습 회귀 검증이 남았다.

### 검증 범위

- 각 워크트리에서 타입 검사를 통과했다. 두 변경을 함께 넣은 임시 소스와 통합 후 로컬 `main`에서 각각 단위 테스트 16건, 콘텐츠 검사, 타입 검사, 린트를 통과했다. 새 테스트 두 건은 검색 순위·정규화와 관계 방향·중복·고립 개념을 각각 다룬다. 코드 품질과 학습 경험을 독립 검토한 뒤 대화상자 재진입 초점, 방향 문구, 접힌 검색창과 회상 복귀 링크를 보완했다.
- 16.4.3 로컬 앱에서 Lightpanda로 [검색 예시 7건](../discovery.md), 트랜잭션의 후속 4건, 잠금 → MVCC 중복 제거와 처음 펼친 회상 복귀를 확인했다. Playwright WebKit에서 320px 검색·본문 도착과 320·375·430·741·768·1280px 연결 목록·다단계 탐색·복귀를 확인했다. 검토 뒤 화면 폭에 따라 방향이 달라지는 복귀 화살표를 제거했다.
- 로컬 HTTPS와 일회용 PostgreSQL 16에서 마이그레이션, 미인증 차단과 로그인, ACID 평가 저장 후 응답 유실을 검증했다. 탐색 후 같은 요청으로 재시도해 다음 복습일과 이력 1건·학습 상태 1건의 일치를 확인했다. 인증·복습 규칙·API·DB 스키마·콘텐츠 원본은 변경하지 않았다. 실제 스마트폰·한글 키보드, 운영 데이터, 원격 CI와 기존 통합 검사 전체는 미검증이다.

## 새 세션 시작 프롬프트

```text
IT Knowledge Atlas의 작업을 이어가자. 로컬 main에서 git status -sb, git worktree list, git log -3을 확인하고 AGENTS.md, docs/context/study-progress.md와 연결된 비전·MVP·디자인 기준을 읽어줘. C의 단계별 경로와 03 개정 천문도로 방향을 정했으니 시안 선정은 반복하지 마.

먼저 로컬 main에 통합한 #25·#27의 구현과 진행 기록을 확인해줘. Next.js 16.4.5의 첫 빌드는 임시 복사본에서만 검증했어. 배포 전 보안 패치와 탐색의 남은 검증 범위를 구분해줘. 시안의 고정 진도와 임시 저장은 앱에 이식하지 마. 기존 인증·복습 일정·API·DB와 사용자 변경을 보존해줘.

독립 작업은 별도 브랜치와 워크트리로 나누고 코드 품질과 학습 경험을 각각 검토하는 에이전트를 활용해줘. 중복 테스트는 피하고 동작은 Lightpanda, 화면은 Playwright WebKit으로 확인해줘. 실제 기기·운영 데이터 검증과 구분하고, 결과와 남은 일은 같은 진행 문서에 갱신해줘. 커밋·병합·푸시·배포는 새 요청이 있을 때만 진행해줘.
```

## 이전 시안 작업의 인수인계

- **현재 소스**는 [학습 화면](../../preview/Atlas.jsx), [검색과 연결](../../preview/ConceptBrowser.jsx), [천문도](../../preview/StarChart.jsx)와 [스타일](../../preview/celestial.css)에 있다. Node.js 24에서 `cd preview` 후 `npm ci`, `npm run storybook` 순으로 실행한다. 로컬 6016 포트에서 Atlas → Design → 03 개정 · 천문도를 연다. `preview/dist`의 보관본은 Git에 포함되지 않는다.
- 시안 반영 전 `871075c`와 시안 포함 소스에서 모두 첫 빌드가 중단됐다. 이후 확인한 원인과 대응 범위는 위에 기록했다.
- **검증 결과**는 Node.js 24에서 `npm test` 14건, `npm run content:check`, `npm run typecheck`, `npm run lint`, 시안 폴더의 `npm run build` 통과다. 시안에는 큰 번들 경고가 있다. WebKit에서 여섯 시안 일괄 전환과 메모 유지, 천문도 평가 후 다음 날짜 표시를 재확인했다. DB 통합 검사와 실제 스마트폰 검증은 남았다.
- **권장 후속 작업**으로 [콘텐츠 기준](../content-review.md) #13, #19의 격리 검사 설계는 병행 가능하다. #10 운영 기록 보호와 #12 실기기 관찰도 디자인 확정과 독립적이다. #14의 실기기 전후 비교는 #12가 선행한다.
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

## 디자인을 기다리지 않는 작업

- **콘텐츠와 탐색**은 #13의 질문·정답 일치와 근거 검토, #25의 별칭·태그 정의, #27의 방향 표시·중복 처리를 병행할 수 있다. 학습 범위와 경로 추천은 #13, #21의 검토 근거를 따른다.
- **기록 보존**은 #10에서 백업 주기·보존 기간·허용 손실량을 정하고, 암호화한 외부 백업을 격리 DB에서 복원해 앱 조회까지 확인한다. #15는 임시 회상 답과 개인 초안을 분리하고 재열기, 실패 안내, 같은 요청 재시도, 원본·진도 보존을 확인해야 한다.
- **회귀 검사**는 #19에서 [CI](../../.github/workflows/ci.yml)가 [통합 검사](../../tests/review.integration.mjs)를 실행하지 않는 점을 확인했다. 기존 검사는 Origin과 세션 없이 POST 성공을 기대한다. [현재 경로](../../app/api/reviews/route.ts)는 출처와 인증을 먼저 검사한다. 격리 DB와 테스트 계정으로 기존 검사를 보완하고 재전송·실패 복구 검사를 재사용한다. 이번에는 정적 대조만 했다.
- **실기기**는 #12에서 기존 앱을 먼저 관찰한다. 로그인 → 오늘 → 개념 → 관계 이동과 복귀 → 회상 → 평가 저장 → 다음 날짜를 확인하고 재방문·실패 재시도까지 기록한다. #14는 이 관찰을 바탕으로 개선 전후를 비교한다.

## 열린 이슈 25건

2026-12-12 GitHub 조회 결과다. 선행 항목은 이슈에 명시된 의존 관계와 운영 순서다. 표의 상태는 이번 작업의 범위이며 원격 이슈를 수정하지 않았다.

| 이슈 | 범위 | 선행 | 진행과 남은 일 |
| --- | --- | --- | --- |
| [#10](https://github.com/yellow-pang/it-knowledge-atlas/issues/10) | 운영 학습 기록 백업 및 복원 검증 | — | 미검증 · 보관 정책을 정하고 별도 DB에 복원 |
| [#11](https://github.com/yellow-pang/it-knowledge-atlas/issues/11) | Mac mini 재부팅 후 서비스 및 데이터 복구 검증 | #10 | 미검증 · 재부팅 전 승인 필요 |
| [#12](https://github.com/yellow-pang/it-knowledge-atlas/issues/12) | 삼성 인터넷 실기기 학습 흐름 및 사용성 검증 | — | 미검증 · 삼성 인터넷과 서로 다른 3일 재방문 필요 |
| [#13](https://github.com/yellow-pang/it-knowledge-atlas/issues/13) | 학습 개념 품질 기준과 검토 흐름 정리 | — | 기준 초안과 기존 5건 검토 목록 작성 |
| [#14](https://github.com/yellow-pang/it-knowledge-atlas/issues/14) | 모바일 학습 동선과 화면 정보 위계 개선 | #12 | C 시안만 검증 · 실기기 전후 비교 필요 |
| [#15](https://github.com/yellow-pang/it-knowledge-atlas/issues/15) | 웹과 모바일에서 학습 노트 초안 작성·재편집 | #10 | 시안의 임시 회상 입력만 가능 · 재접속 편집 미구현 |
| [#16](https://github.com/yellow-pang/it-knowledge-atlas/issues/16) | 검토한 초안을 Markdown 원본에 안전하게 게시 | #15, #10 | 이번 작업에서 미착수 |
| [#17](https://github.com/yellow-pang/it-knowledge-atlas/issues/17) | Notion Markdown 내보내기 자료를 검토 가능한 초안으로 가져오기 | #15, #16 | 이번 작업에서 미착수 |
| [#18](https://github.com/yellow-pang/it-knowledge-atlas/issues/18) | 학습 이력 캘린더와 복습 현황 개선 | #10 | 이번 작업에서 미착수 |
| [#19](https://github.com/yellow-pang/it-knowledge-atlas/issues/19) | PR CI에 격리 PostgreSQL 마이그레이션과 핵심 흐름 회귀 검증 추가 | — | 기존 통합 검사와 인증 조건 불일치 확인 |
| [#20](https://github.com/yellow-pang/it-knowledge-atlas/issues/20) | 검증된 main 버전의 배포 자동화와 실패 복구 | #10, #11, #19 | 이번 작업에서 미착수 |
| [#21](https://github.com/yellow-pang/it-knowledge-atlas/issues/21) | 정보관리기술사 출제기준별 학습 범위와 취약 영역 | #13 | 이번 작업에서 미착수 |
| [#22](https://github.com/yellow-pang/it-knowledge-atlas/issues/22) | 기술사 답안 목차·키워드 작성과 반복 비교 | #10 | 시안의 일회성 답 비교만 가능 |
| [#23](https://github.com/yellow-pang/it-knowledge-atlas/issues/23) | 개념별 능동 회상 퀴즈와 어려운 항목 재학습 | #13, #10 | 시안에서 답 확인·평가 가능 · 재학습 목록 미구현 |
| [#24](https://github.com/yellow-pang/it-knowledge-atlas/issues/24) | 선행 개념 기반의 설명 가능한 학습 경로 추천 | #13, #21 | 시안은 고정 순서 · 개인화 추천 미구현 |
| [#25](https://github.com/yellow-pang/it-knowledge-atlas/issues/25) | 개념 제목·별칭·본문 검색 | — | 로컬 앱에서 제목·본문·일치 근거 확인 · 별칭·태그·시험 연결 남음 |
| [#26](https://github.com/yellow-pang/it-knowledge-atlas/issues/26) | 개념 비교표와 다이어그램의 표현·모바일 가독성 개선 | #13 | 이번 작업에서 미착수 |
| [#27](https://github.com/yellow-pang/it-knowledge-atlas/issues/27) | 개념 백링크와 관계 유형별 역방향 탐색 | — | 로컬 앱에서 방향·중복·학습 복귀 확인 · 비교 원본 없음 |
| [#28](https://github.com/yellow-pang/it-knowledge-atlas/issues/28) | 모바일 PWA의 제한적 오프라인 개념 읽기 | #12 | 이번 작업에서 미착수 |
| [#29](https://github.com/yellow-pang/it-knowledge-atlas/issues/29) | 고정 복습 간격과 FSRS 도입 가치 비교 | #10 | 이번 작업에서 미착수 |
| [#30](https://github.com/yellow-pang/it-knowledge-atlas/issues/30) | 기술사 답안에 대한 근거 기반 AI 피드백 타당성 검토 | #22, #13 | 이번 작업에서 미착수 |
| [#31](https://github.com/yellow-pang/it-knowledge-atlas/issues/31) | 검증된 학습 자료 기반 AI 튜터의 타당성 검토 | #13 | 이번 작업에서 미착수 |
| [#32](https://github.com/yellow-pang/it-knowledge-atlas/issues/32) | 개발·운영 과정의 배움을 학습 노트 초안으로 연결 | #15, #16 | 이번 작업에서 미착수 |
| [#33](https://github.com/yellow-pang/it-knowledge-atlas/issues/33) | GitHub Star를 활용한 IT 학습 후보 추천 타당성 검토 | #15 | 이번 작업에서 미착수 |
| [#34](https://github.com/yellow-pang/it-knowledge-atlas/issues/34) | 직접 작성한 학습 콘텐츠의 라이선스 및 이용 범위 결정 | — | 범위 결정 전 · 기존 라이선스 안내 유지 |
