# 개인 학습 서비스 작업 기록

2026-12-12 인수인계 · [비전](../vision.md) · [MVP](../mvp.md) · [디자인](../../DESIGN.md) · [검증 역할](../../AGENTS.md)

**결정한 방향은 C의 단계별 학습 경로와 03 개정 천문도다.** 디자인 탐색은 여기서 마친다. 기준 커밋 `871075c` 이후 [Storybook 시안](../../preview/README.md)과 검토 문서를 로컬 main에 통합했다. 실제 앱의 화면·인증·복습 저장·API·DB는 그대로다. 원격 push, PR, 이슈 수정, 배포는 하지 않았다.

## 새 세션 시작 프롬프트

```text
IT Knowledge Atlas의 작업을 이어가자. 로컬 main에서 git status -sb, git worktree list, git log -3을 확인하고 AGENTS.md, docs/context/study-progress.md와 연결된 비전·MVP·디자인 기준을 읽어줘. C의 단계별 경로와 03 개정 천문도로 방향을 정했으니 시안 선정은 반복하지 마.

먼저 Next.js 16.4.3의 첫 빌드 중단과 관련 공식 보안 공지를 대조하고 대응 범위를 보고해줘. 다음 개발 우선순위는 실제 앱의 #25 검색과 #27 역방향 탐색이야. GitHub 이슈와 docs/discovery.md를 대조한 뒤 제목·본문 검색, 일치 근거, 선행·후속 구분과 원래 학습으로 복귀하는 흐름부터 진행해줘. 시안의 고정 진도와 임시 저장은 앱에 이식하지 마. 기존 인증·복습 일정·API·DB와 사용자 변경을 보존해줘.

독립 작업은 별도 브랜치와 워크트리로 나누고 코드 품질과 학습 경험을 각각 검토하는 에이전트를 활용해줘. 중복 테스트는 피하고 동작은 Lightpanda, 화면은 Playwright WebKit으로 확인해줘. 실제 기기·운영 데이터 검증과 구분하고, 결과와 남은 일은 같은 진행 문서에 갱신해줘. 커밋·병합·푸시·배포는 새 요청이 있을 때만 진행해줘.
```

## 인수인계 확인 사항

- **현재 소스**는 [학습 화면](../../preview/Atlas.jsx), [검색과 연결](../../preview/ConceptBrowser.jsx), [천문도](../../preview/StarChart.jsx)와 [스타일](../../preview/celestial.css)에 있다. Node.js 24에서 `cd preview` 후 `npm ci`, `npm run storybook` 순으로 실행한다. 로컬 6016 포트에서 Atlas → Design → 03 개정 · 천문도를 연다. `preview/dist`의 보관본은 Git에 포함되지 않는다.
- **우선 확인**은 기본 빌드의 `SecurityFatalError`다. 임시 디렉터리에서 운영 환경 파일 없이 병합 전 `871075c`와 시안 포함 소스를 각각 확인했다. Next.js 16.4.3에서 양쪽 모두 깨끗한 첫 빌드가 컴파일 후 중단됐다. 시안 포함 소스에서 같은 명령 재실행은 성공했다. 의존성 버전은 유지했다. 공지 적용 여부, 수정 버전과 CI 재현은 미확인이다.
- **검증 결과**는 Node.js 24에서 `npm test` 14건, `npm run content:check`, `npm run typecheck`, `npm run lint`, 시안 폴더의 `npm run build` 통과다. 시안에는 큰 번들 경고가 있다. WebKit에서 여섯 시안 일괄 전환과 메모 유지, 천문도 평가 후 다음 날짜 표시를 재확인했다. DB 통합 검사와 실제 스마트폰 검증은 남았다.
- **권장 후속 작업**은 [탐색 검증](../discovery.md)의 #25·#27을 실제 서비스에 연결하는 것이다. [콘텐츠 기준](../content-review.md) #13, #19의 격리 검사 설계는 병행 가능하다. #10 운영 기록 보호와 #12 실기기 관찰도 디자인 확정과 독립적이다. #14의 실기기 전후 비교는 #12가 선행한다.
- 이 문서는 수동으로 갱신한다. 작업을 마칠 때 날짜, 이슈, 변경 위치, 검증과 남은 조건을 기록한다. 시안과 실제 앱, 운영 검증을 구분하며 로그인 정보와 개인 기록은 남기지 않는다.

## 어떤 결정을 거쳤나

1. 학습 홈의 A 질문 우선, B 공부 노트, C 단계별 경로를 비교했다. 사용자는 전체 순서와 현재 위치가 보이는 C를 선택했다. PC는 좌측 경로와 우측 학습, 모바일은 경로에서 한 개념으로 진입한다.
2. C의 공통 동작으로 문예지, 그래픽 포스터, 밤하늘, 산행 지도, 픽셀 항해, 모바일 앱을 비교했다. 사용자는 Atlas 이름과 어울리는 03 밤하늘을 선호했다. 03 개정 천문도를 다음 구현의 기준으로 삼았다.
3. 천문도 개정안에서는 발광 효과와 둥근 강조를 줄이고, 별 다섯 곳 중 현재 단계만 강조한다. 학습 화면에서는 회상과 답 비교에 집중한다. 별자리는 이 단원의 추천 순서를 표현한다. 실제 선행 관계는 트랜잭션을 네 개념이 공통으로 참조한다.
4. Storybook은 별도 시안에만 적용했다. 경로 조작은 Lightpanda로, 화면은 Playwright의 WebKit으로 확인했다. 디자인 도구 후보 전체의 비용·라이선스 비교표와 GitHub Star 조사 결과는 별도 기록을 확인하지 못했다. 추가 서비스 연동은 결정하지 않았다.

## 이번 확인 결과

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
| [#25](https://github.com/yellow-pang/it-knowledge-atlas/issues/25) | 개념 제목·별칭·본문 검색 | — | 제목·본문 시안 확인 · 별칭·태그·시험 연결 남음 |
| [#26](https://github.com/yellow-pang/it-knowledge-atlas/issues/26) | 개념 비교표와 다이어그램의 표현·모바일 가독성 개선 | #13 | 이번 작업에서 미착수 |
| [#27](https://github.com/yellow-pang/it-knowledge-atlas/issues/27) | 개념 백링크와 관계 유형별 역방향 탐색 | — | 시안에서 선행·후속·관련 확인 · 비교 원본 없음 |
| [#28](https://github.com/yellow-pang/it-knowledge-atlas/issues/28) | 모바일 PWA의 제한적 오프라인 개념 읽기 | #12 | 이번 작업에서 미착수 |
| [#29](https://github.com/yellow-pang/it-knowledge-atlas/issues/29) | 고정 복습 간격과 FSRS 도입 가치 비교 | #10 | 이번 작업에서 미착수 |
| [#30](https://github.com/yellow-pang/it-knowledge-atlas/issues/30) | 기술사 답안에 대한 근거 기반 AI 피드백 타당성 검토 | #22, #13 | 이번 작업에서 미착수 |
| [#31](https://github.com/yellow-pang/it-knowledge-atlas/issues/31) | 검증된 학습 자료 기반 AI 튜터의 타당성 검토 | #13 | 이번 작업에서 미착수 |
| [#32](https://github.com/yellow-pang/it-knowledge-atlas/issues/32) | 개발·운영 과정의 배움을 학습 노트 초안으로 연결 | #15, #16 | 이번 작업에서 미착수 |
| [#33](https://github.com/yellow-pang/it-knowledge-atlas/issues/33) | GitHub Star를 활용한 IT 학습 후보 추천 타당성 검토 | #15 | 이번 작업에서 미착수 |
| [#34](https://github.com/yellow-pang/it-knowledge-atlas/issues/34) | 직접 작성한 학습 콘텐츠의 라이선스 및 이용 범위 결정 | — | 범위 결정 전 · 기존 라이선스 안내 유지 |
