# 최신 인수인계

새 세션에서 이 저장소를 열고 다음 한 문장을 입력한다.

> 인수인계 최신 문서 찾아서 이어서 진행해줘

**2026-12-27 기준, 운영 앱과 GitHub main은 `64023ec`로 일치하고 학습 글은 1,030편이다.** 같은 승인 대기에서 반복 검사를 줄이는 변경은 별도로 설치하는 배포 도구에 들어간다. 사용자가 새로운 목표를 지정하면 그 요청을 우선한다.

## 어디까지 진행했나

| 구분 | 확인한 사실 |
| --- | --- |
| 저장소 | 배포한 `64023ec`의 [GitHub CI 18회차](https://github.com/yellow-pang/it-knowledge-atlas/actions/runs/50613289884)가 통과했다. 승인 대기 개선은 그 이후의 변경이다. |
| 학습 기능 | `bd599c6`과 `e5e73ea`에서 개념 지도와 읽기·복귀를 구현했다. `1928b55`에서 [그림 사용설명서](../user-guide.html)를 추가했다. |
| 7차 자료 | `56686aa`에서 새 글 30편을 추가했다. 12개 분야, 질문 묶음 342개, 글 1,030편, 비교표 144편, 연결 2,179쌍이다. [스타 실습](../plans/applied-learning.md#모델과-도구로-연습하기)은 24개 프로젝트 42편이다. |
| Mac mini | 앱·DB와 외부 HTTPS 응답을 확인했다. 앱 갱신 직후 다음 예약 실행은 추가 로그 없이 정상 종료했다. |
| 남은 확인 | 로그인 후 기록 대조, 스마트폰과 화면 읽기 프로그램, 학습 원고의 사람 검토가 남았다. [점검 근거와 이전 검증](study-progress.md)을 참고한다. |

## 새 세션의 첫 점검

[작업 규칙](../../AGENTS.md), [비전](../vision.md), [MVP](../mvp.md), [진행 기록](study-progress.md)의 최신 항목부터 읽는다. 로컬 변경을 보존하고 이미 완료한 항목은 건너뛴다.

```sh
git status -sb
git log -5 --oneline
git log --oneline 64023ec..HEAD
git ls-remote origin refs/heads/main
npm run content:check
```

운영 Mac에서만 `bash scripts/atlas-agent.sh status`로 **설치한 도구와 실행 이미지 커밋**을 확인한다. 별도 기기라면 마지막 확인 날짜를 유지하고 로컬 검증부터 진행한다. 원격 main이 바뀌었다면 그 커밋의 CI와 변경 내용을 다시 확인한다.

## 점검 결과에 따라 이어갈 작업

### 1. 자동 배포 도구의 적용 여부 확인

`bash tests/atlas-deploy.sh`로 [승인 대기와 실제 실패를 구분하는 모의 검사](../../tests/atlas-deploy.sh)를 실행한다. 설치한 도구에 변경이 포함됐는지 대조하고 미반영이면 [운영 안내](../feature-operations.md#main-자동-배포)의 갱신 절차를 확인한다. 새 커밋의 승인이 필요하면 이전 앱과 새 DB의 호환성을 격리 환경에서 검증한다. **운영 반영은 별도 요청이 있어야 한다.** 인수인계 요청만으로 승인·배포·재부팅을 실행하지 않는다.

### 2. 운영 버전 차이가 해소됐다면 학습 동선을 확인

[이슈 #35](https://github.com/yellow-pang/it-knowledge-atlas/issues/35)는 지도 구현과 브라우저 검증을 마쳤다. [실기기 확인표](../mobile-check.md)로 실제 한 손 조작과 화면 읽기 프로그램을 확인한다. 기기가 없으면 미검증으로 남기고 다음 자료 작업을 진행한다. [이슈 #11](https://github.com/yellow-pang/it-knowledge-atlas/issues/11)의 재부팅 복구는 서비스에 영향을 주므로 실행 시점의 별도 승인이 필요하다.

### 3. 다음 자료 후보는 오래된 근거로 답한 AI 진단

**“안내문에서 대출 기간을 7일에서 14일로 고쳤는데 AI가 여전히 7일이라고 답하면 어디를 확인할까?”** 기존 [검색 증강 생성](../../content/concepts/retrieval-augmented-generation.md), [문서 분할](../../content/concepts/document-chunking.md), [검색 평가](../../content/concepts/search-evaluation.md), [답변 충실성](../../content/concepts/rag-faithfulness.md)은 검색과 답변의 오류를 다룬다. 갱신 전후 자료를 비교하는 별도 실습은 아직 없다.

- 원문이 옛 버전인 경우, 검색된 문단만 옛 버전인 경우, 최신 문단을 받아도 답이 틀린 경우를 한 사례에서 구분한다. 7차 때 확인한 공개 스타 `open-webui/open-webui`가 첫 조사 후보다. 현행 공식 문서와 릴리스에서 확인한 동작만 쓴다.
- 최신 공개 스타와 [기존 실습](../plans/applied-learning.md#모델과-도구로-연습하기), 개념의 태그·별칭·출처를 대조한다. 목록을 새로 읽을 수 없으면 확인 시점을 밝히고 기존 후보부터 조사한다. 개인 메모와 전체 목록을 옮기지 않는다.
- 중복되면 기존 글을 보강한다. 새 글은 [작성 기준](../content-review.md)과 [등록 절차](../content-workflow.md)에 맞춰 출처·확인일·검토 범위·회상 문답을 기록한다. 사람의 독립 검토 전에는 `needs_review`를 유지한다. 스타 실습에는 한글·영문 검색 태그와 프로젝트명, 소유자/저장소명을 붙인다.
- 기존 ID·문항·읽기 순서를 보존한다. [목차](../../content/topics)에 새 글을 배치하고 근거가 있는 선행·관련·비교만 연결한다. 후속은 [개념 지도](knowledge-graph.md)가 역방향으로 표시한다. 8차 편수는 미정이다.

## 마무리

변경에 맞춰 [CI 절차](../../.github/workflows/ci.yml)와 [격리 DB 검사](../../README.md#복습과-테스트)를 따른다. 자료를 바꾸면 콘텐츠·단위 검사와 목차, 검색, 지도 복귀, 문서 링크를 확인한다. [학습 순서](../learning-paths.md), [확장 계획](../plans/content-expansion.md), 사용설명서와 README에 바뀐 수치를 반영한다.

상세 결과는 [진행 기록](study-progress.md)에 남기고 이 파일의 기준 시점·미완료 작업·첫 확인 방법을 갱신한다. 이전 세션의 커밋·푸시 요청은 새 세션에 승계되지 않는다.
