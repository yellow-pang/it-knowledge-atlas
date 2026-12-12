# 학습 기록을 보존하며 기존 앱 갱신하기

최초 설정은 [Mac mini 운영 배포](production-deployment.md)를 따른다. 아래는 이미 운영 중인 앱의 갱신 절차다.

## main 자동 배포

PR을 병합하거나 main에 직접 푸시하면 [CI](../.github/workflows/ci.yml)가 실행된다. 로그인한 Mac 사용자의 [launchd 작업](../scripts/atlas-agent.sh)이 3분 간격으로 GitHub의 최신 main을 조회한다. 해당 커밋의 push CI가 성공하면 [배포 도구](../scripts/atlas-ops.sh)가 다음 작업을 실행한다.

1. 개발 폴더와 분리된 Git 저장소에서 최신 커밋을 가져와 Docker 이미지를 만든다. 원격 파일을 Mac의 셸에서 실행하지 않는다. 배포 도구와 운영 Compose는 설치한 사본을 사용한다. GitHub에 운영 비밀을 올리거나 외부에서 Mac에 접속할 포트를 추가하지 않는다. **main에 쓰기 권한이 있는 사람은 운영 앱에 실행될 코드를 바꿀 수 있다.**
2. 기존 앱이 서비스하는 동안 DB를 암호화해 Mac에 보관하고 임시 Docker DB에 복원한다. 복원에 실패하면 교체를 중단한다. 기존 앱·원격 커밋·CI 상태를 다시 확인한다.
3. 이전 앱 이미지를 보존하고 마이그레이션 후 앱만 교체한다. 이미지 ID, 앱 계정의 신규 표 접근과 권한, 로그인 화면과 인증 없는 복습·노트·답안 API 응답을 확인한다. 실패하면 이전 앱 기동을 시도한다. DB는 되돌리지 않는다. 교체 중 잠시 접속이 끊길 수 있다.

### 설치와 사용

기존 OrbStack 사용자로 로그인한다. Git, Docker Compose, GitHub CLI의 저장소·Actions 읽기 권한, age가 필요하다. 루트의 `.env.production`은 소유자만 읽도록 하고 이동하지 않는다. 로그인 후 실행되는 LaunchAgent이므로 로그아웃, Mac 절전 또는 OrbStack 중지 중에는 배포하지 않는다. 재개하면 최신 main을 다시 확인한다.

```sh
bash scripts/atlas-agent.sh prepare
# 처음에만 검토한 최신 main의 40자리 해시를 지정한다.
bash scripts/atlas-agent.sh approve "$(git rev-parse HEAD)"
bash scripts/atlas-agent.sh start
bash scripts/atlas-agent.sh status
```

- `status`로 자동 실행 여부, 설치한 도구와 실제 앱의 커밋을 각각 본다. 상시 작업은 `~/Library/Application Support/ITKnowledgeAtlas/state/agent.log`에 결과를 남긴다. CI 대기 중이면 다음 주기에 재확인한다. 앱 로그인 뒤 실제 개인 데이터가 보이는지는 별도 확인 사항이다.
- 새 커밋에서 `migrations/`, `scripts/deploy/`, `.env.production.example` 또는 이전 앱과의 이력 관계가 바뀌면 자동 진행을 멈춘다. 이전 앱이 새 DB를 사용할 수 있는지 검토한 뒤 `approve`에 해당 SHA를 지정한다. 원격 main과 CI를 우회하지 않는다. 운영 Compose가 바뀌면 사본도 갱신한다.
- 운영 도구를 갱신하려면 `stop` → 변경 검토 → `prepare` → `start` 순으로 실행한다. `stop`은 자동 실행만 중지한다. `poll`로 한 번 실행할 수도 있다. 예약 작업과 수동 배포는 잠금을 공유한다. 비정상 종료 후 잠금이 남았다면 실행 중인 작업이 없고 앱과 DB 상태를 확인한 경우에만 빈 `state/lock` 디렉터리를 제거한다.
- 빌드 이후 실패한 커밋은 재시도하지 않는다. 원인을 해결한 후 `approve`로 재시도하거나 수정한 커밋을 올린다. `bash scripts/atlas-agent.sh rollback --confirm`은 직전 이미지로 앱을 복귀하고 같은 버전의 자동 재배포를 막는다. 더 최신 커밋도 막으려면 우선 `stop`을 사용한다.
- 백업은 같은 Mac의 전용 폴더 `~/Library/Application Support/ITKnowledgeAtlas/backups/`에 남긴다. `keys/`의 복호화 키는 공유하지 않는다. 같은 Mac이 손상되면 두 가지를 함께 잃을 수 있다. 추가 수동 백업은 `bash scripts/atlas-agent.sh backup --confirm`을 쓴다. 정시 백업과 오래된 파일 삭제는 별도로 설정하지 않았다.

## 외부 사본을 추가할 때 · #10

**정책 제안**은 매일 1회와 스키마 변경 직전 백업, 30일 보관, 허용 손실 24시간이다. 주기·보관 기간·허용 손실은 사용자가 확정한다. 예약 실행, 경보, 만료 사본 삭제는 자동화하지 않았다. 손실 가능 시간은 마지막으로 복원할 수 있는 외부 사본의 기준 시각부터 계산한다.

1. Mac mini의 운영 체크아웃에서 기존 OrbStack 사용자로 작업한다. 로컬 Docker 소켓과 Compose, Git, Bash, `age`, `shasum`을 준비한다. `DOCKER_HOST`와 `DOCKER_CONTEXT` 재지정 없이 대상이 `it-knowledge-atlas-prod`의 `db/atlas_prod`인지 확인한다. 기존 `.env.production`은 소유자만 읽고 쓰게 하고 셸로 불러오지 않는다. 환경 파일, 전체 컨테이너 설정, 명령 추적과 원본 로그를 공유하지 않는다.
2. `bash scripts/atlas-ops.sh status`로 DB와 앱 연결을 확인한다. [운영 스크립트](../scripts/atlas-ops.sh)는 기존 앱 이미지의 커밋과 해당 Git 트리의 `content`를 찾는다. 라벨이 없는 구 이미지의 커밋은 미상으로 두고 이미지 ID와 콘텐츠 지문을 보존한다. 배포 대상 커밋으로 추측해서 채우지 않는다.
3. Mac 외부 저장소가 실제로 연결됐는지 확인한다. 본인만 접근하는 기존 디렉터리 경로를 `ATLAS_BACKUP_DIR`에, 본인의 age **공개 키**를 `ATLAS_AGE_RECIPIENT`에 설정해 내보낸다. 개인 키는 Mac이나 사본을 잃어도 따로 꺼낼 수 있게 보호한다. 운영 환경 파일과 Git 리비전도 별도로 보존한다.
4. `bash scripts/atlas-ops.sh backup --confirm`을 실행한다. DB 덤프를 바로 암호화하며 로그인 세션 데이터와 전역 DB 역할은 포함하지 않는다. 새 폴더에 `atlas.dump.age`, `SHA256SUMS`, `revision`과 완료 표식 `COMPLETE`가 있어야 한다. `revision`에는 UTC 시각, PostgreSQL 버전, 커밋, 콘텐츠 트리와 이미지 ID가 있다. 전송 전 체크섬을 별도 보관하고 외부에서 다시 가져온 사본과 비교한다.
5. 격리한 로컬 Docker 환경에 `postgres:16.11-alpine`과 `openssl`을 준비한다. `COPY_DIR`은 가져온 사본 폴더, `KEY_FILE`은 본인만 읽을 수 있는 age 개인 키 **파일 경로**로 지정한다. 키 내용을 명령에 넣지 않는다.

   ```sh
   bash scripts/restore-copy.sh --confirm "${COPY_DIR:?}" "${KEY_FILE:?}"
   ```

   [복원 스크립트](../scripts/restore-copy.sh)는 완료 표식과 체크섬을 확인한 뒤 네트워크가 없는 새 컨테이너와 별도 볼륨의 `atlas_restore`에 한 트랜잭션으로 복원한다. 학습 상태의 최근 평가 시각·예정일에 대응하는 이력이 있고 세션이 비었는지 검사한 뒤 임시 컨테이너와 볼륨을 정리한다. 원본과의 건수 대조나 앱 조회는 포함하지 않는다.
6. [별도 격리 앱 복원 절차](production-deployment.md#외부-사본으로-격리-복원)에 따라 같은 사본을 새 빈 DB에 다시 복원한다. 백업 시점의 코드·콘텐츠와 격리용 자격 증명으로 로그인해 이력과 다음 복습일을 대조한다. 노트·답안이 있는 버전이면 초안 재열람, 가져온 원본, 승인한 Markdown과 답안 시도도 대조한다. 개인 기록과 원문은 결과에 옮기지 않는다.

실패하면 마지막 정상본을 보존하고 스키마 변경과 재부팅을 보류한다. 여유 공간·쓰기 권한·외부 연결, 체크섬·키 쌍·DB 버전 중 실패 단계에 해당하는 항목을 확인한다. 새 사본이나 새 빈 DB로 재시도하고 손실 가능 시간을 기록한다. 기존 DB를 복원 대상으로 사용하지 않는다.

## 재부팅을 선택한 경우 · #11

- **재부팅 전**에는 외부 사본 복원 결과와 점검 시간, 현장 로그인 수단, 다른 서비스의 중단 영향을 확인한다. `status` 결과와 기존 Tunnel·외부 HTTPS, 로그인 후 최근 이력·다음 복습일을 확인한다. 재부팅 승인이 있으면 macOS 메뉴에서 재시동한다. 배포 자체에는 재부팅이 필요 없다.
- **재부팅 후**에는 수동으로 시작하기 전에 OrbStack, DB, 앱, Tunnel과 다른 서비스가 어디까지 자동 복구됐는지 확인한다. 로그인 뒤에만 기동했다면 따로 표시한다. `unless-stopped`는 OrbStack과 Tunnel의 시작을 보장하지 않는다.
- **수동 복구**가 필요하면 OrbStack을 열고 기존 컨테이너와 볼륨을 확인한다. 멈춘 기존 DB만 아래 첫 명령으로 시작하고 정상 상태가 된 뒤 멈춘 앱에 두 번째 명령을 사용한다. 컨테이너나 볼륨이 없으면 초기화하지 않고 대상을 다시 확인한다.

  ```sh
  docker compose -p it-knowledge-atlas-prod --env-file .env.production -f compose.production.yaml start db
  docker compose -p it-knowledge-atlas-prod --env-file .env.production -f compose.production.yaml start app
  bash scripts/atlas-ops.sh status
  ```

로컬이 정상이면 기존 Tunnel 커넥터와 루프백 대상 포트를 확인한다. 외부 HTTPS에서 미인증 접근 차단, 로그인과 재부팅 전 기록·예정일을 대조한다. 다른 서비스도 확인하고 자동 복구 여부, 중단 시간과 수동 조치를 구분해 남긴다.

## 수동 배포를 직접 실행할 때 · #19, #20

[CI](../.github/workflows/ci.yml)는 main 대상 PR과 main push에서 단위·콘텐츠·타입·린트·빌드 후 일회용 PostgreSQL로 마이그레이션과 로그인·복습 저장·이력 보존을 검사한다. 실패하면 서비스 준비 로그와 통합 검사 요약의 마지막 단계, 종료 코드, 소요 시간을 확인한다. [기존 main push 결과](context/study-progress.md)와 새 PR 실행 결과는 따로 기록한다.

운영 갱신은 **Mac mini에서 사람이 승인한 커밋 하나**에 대해 실행한다. CI에서 운영 비밀이나 Docker 접근 권한을 사용하지 않는다. 로컬 `gh`에는 저장소 콘텐츠와 Actions 실행 조회 권한이 필요하다. 상시 배포 서버는 추가하지 않는다. Actions 사용량, Mac 빌드 시간·디스크, 외부 보관 비용은 별도로 확인한다. 앱 교체 중 잠시 접속이 끊길 수 있다.

1. 자동 배포를 중지하고 격리 환경에서 이전 앱이 변경 후 DB를 읽고 쓸 수 있는지 확인한다. 기존 복습 이력과 예정일, 인증, 신규 기록의 보존을 전후로 대조한다. 호환되지 않으면 변경을 나눠 이전 앱과 함께 쓸 수 있게 할 때까지 갱신을 보류한다.
2. [마이그레이션](../migrations/)은 노트·가져온 원본·재전송 처리와 답안 시도 테이블을 추가한다. [다섯 번째 변경](../migrations/1797000002000_practice_task_snapshot.js)은 답안에 문항 정보 열을 추가한다. 기존 답안은 버전 미상으로 남긴다. [배포 스크립트](../scripts/deploy/migrate.mjs)는 `atlas_owner`로 변경을 적용한다. `atlas_app`은 `study_note`·`study_note_operation`·`learning_state`를 조회·추가·수정하고 `study_note_original`·`practice_attempt`·`review_event`는 조회·추가만 한다. 새 테이블을 삭제하는 `down`은 앱 복귀에 쓰지 않는다.
3. 변경 없는 운영용 main에서 위 백업 설정을 준비한다. 승인한 40자리 커밋을 `APPROVED_COMMIT`에 지정한다. 다른 갱신을 동시에 실행하지 않는다.

   ```sh
   ATLAS_SCHEMA_COMPATIBLE="${APPROVED_COMMIT:?}" bash scripts/atlas-ops.sh release --confirm
   ```

   로컬 HEAD와 원격 main·승인 해시가 같고 해당 push CI가 성공해야 진행한다. 커밋에서 이미지를 빌드하고 기존 이미지를 `ita-local:previous`로 보관한다. 암호화 백업 후 마이그레이션을 실행하고 앱만 교체한다. 새 백업의 외부 복원 검사는 별도다.
4. `status`로 앱의 DB 조회와 내부 응답을 확인한다. 기대값은 `/api/health`와 `/login` 200, 미인증 `POST /api/reviews` 401이다. 외부 HTTPS 로그인, 기존 기록과 아래 화면은 브라우저에서 직접 확인한다.

| 실패 지점 | 조치 |
| --- | --- |
| 버전·CI 확인, 빌드, 백업 | 앱 교체 전에 중단된다. 커밋·조회 권한·공간·사본 상태를 확인한다. |
| 마이그레이션 | 기존 앱을 유지한다. 적용된 버전과 앱 권한을 확인하고 호환되는 수정으로 진행한다. DB가 자동으로 이전 상태가 된다고 가정하지 않는다. |
| 새 앱 기동·내부 응답 | 이전 이미지 기동을 자동 시도한다. 종료 메시지와 `status`로 복귀 여부를 확인한다. |
| 후속 확인에서 앱 문제 | 앱이 중단돼도 DB가 정상이고 호환되는 이전 이미지가 있으면 수동 복귀할 수 있다. 복귀 승인 후 `bash scripts/atlas-ops.sh rollback --confirm`으로 앱만 복귀하고 4단계를 반복한다. 이전 태그는 한 개뿐이며 다음 갱신이 덮어쓸 수 있다. |
| 복귀도 실패 | 추가 배포를 멈춘다. DB·볼륨과 정상 사본을 그대로 두고 기존 컨테이너, 이미지 ID와 환경 설정을 대조한다. DB 복원은 별도 복구 결정이 필요하다. |

## 갱신 후 학습 화면

- **오늘** `/`에서 추천한 복습은 문제부터, 새 개념은 원리부터 연다. 검색은 ‘개념 검색’을 펼친다. 모바일 메뉴는 상단 오른쪽에서 연다.
- **학습 경로** `/path`에서 복습 예정일이나 선행 개념에 따른 추천 이유를 보고 직접 선택한다. 모바일에서 ‘전체 경로’로 돌아가 다른 단계의 원리를 읽고, 원래 개념을 선택하면 작성 중인 답을 이어 볼 수 있다. 다른 문제로 이동하거나 새로고침하기 전에는 남길 답을 직접 저장한다.
- **시험 범위** `/exam`에서는 버전을 고르고 영역 출처와 개념 연결 근거를 펼친다. 집계는 확인된 연결만 포함한다.
- **기록** `/history`에서 서울 날짜를 골라 평가와 현재 예정일을 확인한다. 최근 ‘다시’·‘어려움’인 개념을 **답안 연습** `/practice`에서 열어 원본과 비교한 뒤 답안을 저장한다. ‘이 과제의 지난 시도’에서 같은 문항 버전의 답안끼리 비교한다. 개정 전 답안은 ‘지난 문항’, 문항 정보가 없는 답안은 ‘문항 버전 미상’에서 한 건씩 읽는다. 복습일은 기억 상태를 별도로 평가할 때 바뀐다.
- **노트** `/notes`에서 비공개 초안을 직접 저장하고 목록에서 다시 연다. Notion 후보 저장 시 선택한 부분과 원본 파일 전체를 보관하므로 먼저 민감정보를 점검한다. 출처와 권리를 검토해 승인한 버전은 Markdown으로 내려받아 [확인값과 함께 등록](content-workflow.md#승인한-노트-등록하기)한다. 배포 뒤에는 실제로 실행한 이미지의 커밋을 배포 기록에서 확인하고 해당 버전의 파일도 대조한다. 재편집해 저장하면 다시 승인해야 한다. 저장 응답을 확인하지 못하면 화면을 떠나기 전에 같은 요청으로 재시도한다.
- **오프라인 읽기**는 로그인 후 개념에서 ‘오프라인 보관’을 선택하고 로그인과 다른 12자 이상 암호로 글 한 편을 암호화한다. 같은 브라우저의 `/reader.html`에서 열고 온라인으로 돌아오면 원본과 비교한다. 새 글은 이전 글을 교체한다. 암호 복구, 평가·노트·답안 저장과 동기화는 지원하지 않는다.
- HTTPS, 서비스 워커, Web Crypto와 브라우저 저장소가 필요하다. 저장소 제한이나 삭제로 보관본을 잃을 수 있다. 로그아웃 버튼은 해당 브라우저의 보관본 삭제를 시도한다. 세션 만료나 다른 기기의 로그아웃으로 삭제를 보장할 수 없다. 공유 기기에서는 보관을 피하고 사용 후 읽기 화면에서 삭제 여부를 확인한다.
