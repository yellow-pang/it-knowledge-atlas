# Mac mini 운영 배포

이 구성은 병합 후 검증된 main 커밋으로 실행한다. 5-C-2에서 최초 운영 배포와 기본 외부 접속을 확인했다. 기존 OrbStack 방식에 맞춰 앱과 PostgreSQL 16을 별도 Compose 프로젝트와 네트워크로 실행한다. 앱은 컨테이너 안의 `0.0.0.0:3002`에 바인딩하고 Mac에서는 `127.0.0.1:3002`에만 게시한다. DB는 호스트 포트를 게시하지 않는다. OrbStack의 다른 컨테이너 접근 경로까지 차단한다고 가정하지 않는다. 앱 자체 로그인을 사용하며 진단 API는 운영에서 404를 반환한다. Cloudflare Access는 필수 조건이 아니다. [인증 전략 결정 기록](decisions/002-application-authentication.md)을 따른다.

배포 때 필요한 환경 변수와 검증 결과는 [운영 배포 설정·검증 점검표](deployment-checklist.md)를 따라 비밀값 없이 별도 기록한다.

이미 실행 중인 앱을 갱신할 때는 [main 자동 배포, 암호화 백업과 격리 복원 및 앱 복귀](feature-operations.md)를 먼저 확인한다. 아래 수동 덤프 예시는 평문 파일을 만들므로 암호화 스크립트와 함께 실행할 필요가 없다.

## 최초 배포와 갱신

1. 병합된 main의 검증된 커밋을 운영용 체크아웃에서 확인하고, 기존 서비스·포트·디스크 여유를 확인한다. 다른 Compose 프로젝트나 개발 DB를 사용하지 않는다. 이 문서의 명령은 해당 체크아웃에서 실행한다.
2. 최초 설정 시에만 `.env.production.example`을 `.env.production`으로 복사하고 `chmod 600 .env.production`을 실행한다. **기존 운영 환경 파일은 덮어쓰지 않는다.** DB 비밀번호 두 개는 **서로 다른 긴 영문·숫자 무작위 값**으로 설정한다. README의 비밀번호 해시 생성 절차에 따라 별도의 앱 로그인 해시와 계정 ID를 설정한다. `APP_ORIGIN`에는 실제 접속 주소의 HTTPS 출처만 설정한다(예: `https://atlas.example.com`, 경로와 마지막 `/` 제외). 포트가 있으면 포함한다. 로그인·로그아웃·복습 저장의 Origin 검사가 이 값과 정확히 일치해야 한다. `AUTH_SESSION_DAYS`는 1~30일이다. 셸 환경에 같은 변수명이 설정돼 있으면 Compose의 env-file보다 우선할 수 있으므로 제거한다. 파일과 자격 증명은 Git·로그에 넣지 않고 안전하게 보관한다. 포트가 사용 중이면 `ATLAS_PORT`를 비어 있는 루프백 포트로 변경한다.
3. `docker compose --env-file .env.production -f compose.production.yaml build`로 고정된 커밋의 앱과 Markdown을 빌드한다. Dockerfile은 기본 `npm run build`(Turbopack)를 사용하며 5-C-2 운영 이미지에서 성공했다. `docker compose --env-file .env.production -f compose.production.yaml up -d --wait db`로 전용 DB를 시작한다.
4. 프로젝트 이름 `it-knowledge-atlas-prod`, 서비스 `db`, DB `atlas_prod`, 계정 `atlas_owner`가 맞는지 확인한다. `docker compose --env-file .env.production -f compose.production.yaml run --build --rm migrate`를 실행한다. `--build`는 이전 마이그레이션 이미지가 남아 있어도 현재 커밋으로 다시 빌드하기 위해 필요하다. 마이그레이션은 내부 호스트와 DB·계정을 검사하고 앱 계정에 필요한 테이블 권한을 부여하고 해당 자격 증명으로 실제 연결을 확인한다. 기존 비밀번호와 환경 파일이 다르면 실패하며 자동 변경하지 않는다. 운영 DB를 개발 명령이나 통합 테스트 대상으로 사용하지 않는다. 스키마 변경 전 백업하고 변경 내용을 검토한다.
5. `docker compose --env-file .env.production -f compose.production.yaml up -d --wait app`을 실행한다. `docker compose --env-file .env.production -f compose.production.yaml ps`와 루프백의 `http://127.0.0.1:3002/api/health`로 프로세스 상태를 확인한다. 다른 포트를 선택했다면 주소를 바꾼다. 운영 모드에서는 Secure 쿠키와 HTTPS 출처 검사를 사용하므로 루프백 HTTP에서 로그인·학습 기능을 확인할 수 없다. 별도 격리 HTTPS 환경에서 로그인과 학습·복습을 검증한다. `/api/health`는 개인 데이터를 반환하지 않는다. 상태 확인은 앱 HTTP 응답과 DB 준비 상태를 나타내며 모든 기능의 정상 동작을 보장하지 않는다.
6. 자동 배포를 활성화하면 콘텐츠 변경도 main CI 성공 후 반영된다. 수동 설치에서는 위 절차를 반복한다. 콘텐츠는 이미지에 포함되며 실행 중 파일 변경이 반영되지 않는다. DB 볼륨과 개인 기록은 빌드로 초기화되지 않는다. 적용 커밋을 백업과 함께 기록한다.

DB 최초 생성 후 환경 파일만 바꿔서는 DB 비밀번호가 바뀌지 않는다. 앱 계정이 이미 있으면 마이그레이션은 비밀번호를 변경하지 않는다. 자격 증명 교체는 DB의 해당 역할과 환경 파일을 함께 변경하고 재연결을 확인한다. `down -v`, 볼륨 삭제, 초기화는 사용하지 않는다. 컨테이너 재시작 정책은 Mac 및 OrbStack 자동 기동을 보장하지 않는다.

## 백업과 복원

[#10](https://github.com/yellow-pang/it-knowledge-atlas/issues/10)의 **운영 정책은 미확정**이다. 하루 1회와 스키마 변경 직전 백업, 30일 보관, 허용 손실 24시간을 제안한다. 1회만 실패해도 목표를 넘길 수 있어 마지막으로 복원 가능한 외부 사본의 기준 시각을 확인한다. 이 절차는 실행이나 알림, 만료된 사본의 삭제를 자동화하지 않는다.

### 개발용 복원 연습

개발 체크아웃에서 Node.js 22.12 이상(권장 24), 로컬 Unix 소켓을 사용하는 Docker 컨텍스트와 `postgres:16.11-alpine` 이미지를 준비한다. `npm ci` 후 [검증 스크립트](../scripts/verify-dev-backup.mjs)를 `node scripts/verify-dev-backup.mjs`로 실행한다. 별도 빌드나 운영 환경 파일은 필요 없다.

5-B에서는 같은 테스트 인스턴스의 다른 DB에 복원한 이력 건수만 확인했다. 이번 연습은 일회용 PostgreSQL 16 인스턴스 두 개와 별도 볼륨을 사용한다. 다음 세 검사를 모두 통과하고 임시 자원 정리까지 성공해야 한다.

1. 복원한 모의 복습 이력 2건, 학습 상태 1건과 마이그레이션 이력이 원본과 같다.
2. 잘린 덤프의 복원은 롤백되고 이미 있는 DB에 다시 복원하려는 시도는 거부된다. 정상 복원본은 유지된다.
3. 환경 파일 없는 임시 폴더에서 개발 모드 앱으로 로그인한다. 홈의 복습 예정일과 학습 시작 1개 표시가 맞고 조회 전후 원본과 복원본의 학습 기록이 그대로다.

### 운영 백업과 외부 보관

운영 체크아웃에서 대상 프로젝트와 DB를 확인한다. [pg_dump](https://www.postgresql.org/docs/16/app-pgdump.html)는 한 DB의 일관된 사본을 만들며 전역 역할은 포함하지 않는다. 아래 명령은 **암호화 전** 덤프만 만든다. 접근이 제한된 암호화 디스크에 두고 비밀번호·접속 문자열·덤프·개인 기록은 저장소, 이슈, 로그에 남기지 않는다.

```sh
(
  set -eC
  umask 077
  mkdir -p "$HOME/atlas-backups"
  chmod 700 "$HOME/atlas-backups"
  directory=$(mktemp -d "$HOME/atlas-backups/atlas-$(date +%Y%m%d-%H%M%S)-XXXXXX")
  dump="$directory/atlas.partial"
  docker compose --env-file .env.production -f compose.production.yaml exec -T db pg_dump -U atlas_owner -d atlas_prod -Fc > "$dump"
  test -s "$dump"
  docker compose --env-file .env.production -f compose.production.yaml exec -T db pg_restore --list < "$dump" > /dev/null
  mv "$dump" "$directory/atlas.dump"
)
```

1. 종료 코드와 경고를 확인한다. 실패한 `.partial` 파일은 사용하지 않는다. 파일 크기와 목록 확인만으로 복원 성공을 판정하지 않는다. 백업 시각, PostgreSQL 버전, 배포 커밋과 콘텐츠 리비전을 비공개 점검표에 남긴다.
2. 덤프를 암호화해 본인만 접근하는 Mac 외부 저장소에 복사한다. 복구 키는 사본과 분리해 Mac을 잃어도 꺼낼 수 있게 보관한다. 외부에서 다시 받은 암호문의 체크섬을 전송 전 값과 대조한다.
3. 덤프·암호화·전송·복원 중 실패하면 실패한 파일을 정상본에서 제외한다. 마지막 정상본을 유지하고 실패 단계와 손실 가능 시간을 알린다. 용량·권한·연결·키 접근을 확인한 뒤 새 이름으로 재시도한다. 정상본을 확보하기 전에는 스키마 변경을 보류한다.

### 외부 사본으로 격리 복원

1. 운영과 분리된 PostgreSQL 16 인스턴스에 새 볼륨과 빈 DB, 전용 복원 계정을 준비한다. 운영 DB를 덮어쓰지 않는다. 신뢰할 수 있는 외부 사본을 격리 환경에서만 복호화하고 복원 대상 호스트·포트·DB를 재확인한다.
2. [pg_restore](https://www.postgresql.org/docs/16/app-pgrestore.html)로 한 트랜잭션에서 복원한다. 아래 변수는 모두 격리 환경의 값으로 지정한다.

   ```sh
   pg_restore --single-transaction --no-owner --no-privileges \
     -h "${RESTORE_HOST:?}" -p "${RESTORE_PORT:?}" -U "${RESTORE_USER:?}" \
     -d "${RESTORE_DB:?}" "${RESTORE_DUMP:?}"
   ```

3. 백업 시점의 마이그레이션과 [앱 권한](../scripts/deploy/migrate.mjs)을 대조해 격리용 앱 역할에 필요한 권한만 부여한다. 운영 마이그레이션 명령을 그대로 실행하지 않는다. 별도 자격 증명과 같은 코드·콘텐츠 리비전으로 외부에 공개하지 않은 앱을 격리 DB에만 연결한다.
4. 최근 복습 이력과 학습 상태·다음 예정일을 대조하고 앱에서 로그인 후 오늘의 복습과 학습 현황이 일치하는지 확인한다. [점검표](deployment-checklist.md)에 확인일, 외부 사본 접근·복호화·복원·조회별 성공/실패/미검증, 재시도 결과만 기록한다. **같은 Mac에서 운영 백업을 임시 DB에 복원했다. 외부 사본과 재해 복구는 별도다.**

## 5-C-2 배포와 검증 결과

2026-11-01 기준 **5-C-2 운영 배포와 기본 접속 확인을 완료**했다. 배포 기준은 main의 `bb2e98b`이며, 이 문서의 후속 변경 자체가 운영 앱에 반영됐다는 뜻은 아니다.

- 운영 이미지 빌드와 전용 DB의 학습·인증 마이그레이션, 앱·DB 정상 상태를 확인했다. 사용자가 기존 Tunnel에 단일 단계 서브도메인과 DNS 경로를 추가했다.
- 외부 HTTPS에서 로그인 화면, 미인증 학습 화면의 로그인 이동, 미인증 복습 API 거부 및 운영 진단 API 404를 확인했다. 사용자는 기본 사용과 로그아웃 후 로그인 화면 이동을 확인했다. 운영 DB에서는 기록 내용을 조회하지 않고 복습 이력과 학습 상태의 존재만 확인했다.
- 별도 임시 DB와 로컬 HTTPS에서 로그인, Secure·HttpOnly 쿠키, 학습·시험 연계 화면, 복습 저장, 세션 재사용, 로그아웃 후 API 차단과 다른 출처 거부를 확인했다. 임시 DB 결과를 운영 환경 전체 검증으로 간주하지 않는다.
- 기존 운영 컨테이너가 계속 실행 중인 것은 확인했으나 기존 서비스의 전체 기능은 검증하지 않았다. Cloudflare 계정 플랜·결제 설정과 도메인 비용은 미확인이므로 무료 운영 여부는 계정에서 확인해야 한다. 일반 스크립트 요청은 403을 받았고 브라우저 사용자 에이전트 요청은 정상 응답했으며 원인 정책은 미확인이다.

남은 작업은 삼성 인터넷 실기기의 전체 동선·장기 세션·이동 중 사용, 운영 백업과 별도 DB·볼륨 복원, Mac 및 OrbStack 재부팅 후 복구다. 실제 외부 인증 쿠키 속성, 다른 접근 경로의 우회 가능성, 저장 실패와 복구도 추가 확인한다.

## 인증 운영

운영 쿠키는 Secure이므로 HTTPS에서만 전송된다. `APP_ORIGIN`은 외부 주소와 정확히 같아야 하며 운영 모드에서 HTTP 출처는 상태 변경에 허용되지 않는다. Tunnel 연결 전에는 별도의 격리 HTTPS 환경에서 로그인·로그아웃·복습 및 CSRF를 확인한다. 실제 서브도메인 연결 시 브라우저의 출처와 `APP_ORIGIN`이 일치하는지 확인하고 정상 로그인·복습 저장 및 다른 Origin의 요청 거부를 검증한다. 환경 파일은 접근 권한을 제한하고 백업 시 비밀로 취급한다. 세션 토큰은 무작위 값이며 별도 서명 비밀키는 필요하지 않다. 로그인 비밀번호를 교체하거나 유출이 의심되면 해시를 교체하고 서버 측 세션을 모두 폐기한다. 제한 해제와 세션 폐기 방법은 [README](../README.md#개인-로그인-설정)를 따른다. 인증 실패의 민감한 값은 기록하지 않으며 외부 공개 전 모니터링과 원본 우회 경로를 점검한다.

로그인 실패 제한은 IP나 ID를 구분하지 않는 전역 카운터이므로 외부인이 반복 실패를 유발하면 본인의 새 로그인도 15분간 차단될 수 있다. 초기에는 이 단순한 방식을 유지하고 실제 사용 중 문제가 생기면 접근 경로와 제한 방식을 재검토한다.
