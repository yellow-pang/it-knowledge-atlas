#!/usr/bin/env bash
# Mac mini의 기존 Atlas 프로젝트에서 수동 작업과 자동 배포를 직렬화한다. 환경 파일을 source하지 않는다.
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
root=$(pwd -P)
fail() { printf '%s\n' "$*" >&2; exit 1; }
action=${1:-help}
case "$action" in
  status) ;;
  backup|release|rollback|auto) [[ "${2:-}" == --confirm ]] || fail "실행할 작업과 --confirm을 지정하세요." ;;
  *) fail "사용법: bash scripts/atlas-ops.sh status | backup --confirm | release --confirm | rollback --confirm" ;;
esac
env_file=${ATLAS_ENV_FILE:-$root/.env.production}
state="$HOME/Library/Application Support/ITKnowledgeAtlas/state"
pending="$state/pending-review"
mkdir -p "$state"
[[ -f "$env_file" && ! -L "$env_file" ]] || fail "운영 환경 파일이 필요합니다."
[[ -z "${DOCKER_HOST:-}" && -z "${DOCKER_CONTEXT:-}" ]] || fail "Docker 원격 재지정을 해제하세요."
host=$(docker context inspect --format '{{.Endpoints.docker.Host}}')
[[ "$host" == unix:///* ]] || fail "로컬 Docker 컨텍스트가 필요합니다."
unset POSTGRES_PASSWORD APP_DB_PASSWORD APP_ORIGIN AUTH_USERNAME AUTH_PASSWORD_HASH AUTH_SESSION_DAYS ATLAS_PORT COMPOSE_PROJECT_NAME
compose() {
  docker --host "$host" compose -p it-knowledge-atlas-prod --env-file "$env_file" -f compose.production.yaml "$@"
}
db_ready() {
  [[ $(compose exec -T db psql -XAt -v ON_ERROR_STOP=1 -U atlas_owner -d atlas_prod -c \
    "SELECT current_database()='atlas_prod' AND current_user='atlas_owner' AND to_regclass('public.learning_state') IS NOT NULL") == t ]]
}
app_ready() {
  compose exec -T -e "CHECK_NEW=${1:-no}" app node -e '
    const pg = require("pg");
    const client = new pg.Client({connectionString:process.env.DATABASE_URL,connectionTimeoutMillis:3000});
    (async () => {
      await client.connect();
      await client.query("SELECT concept_id FROM learning_state LIMIT 0");
      const url = "http://127.0.0.1:3002";
      const checks = [["/api/health",200],["/login",200],["/api/reviews",401]];
      if (process.env.CHECK_NEW === "yes") {
        await client.query("SELECT task_snapshot FROM practice_attempt LIMIT 0");
        for (const table of ["study_note","study_note_operation","study_note_original","practice_attempt"]) {
          const rights = ["SELECT","INSERT"];
          if (table === "study_note" || table === "study_note_operation") rights.push("UPDATE");
          const {rows} = await client.query("SELECT bool_and(has_table_privilege(current_user,$1::text,p)) AS ok FROM unnest($2::text[]) p", [table,rights]);
          if (!rows[0].ok) throw new Error();
        }
        checks.push(["/api/notes",401],["/api/practice",401]);
      }
      for (const [path,status] of checks) {
        const response = await fetch(url+path, {redirect:"manual",signal:AbortSignal.timeout(5000),
          ...(status===401 ? {method:"POST",headers:{Origin:process.env.APP_ORIGIN}} : {})});
        if(response.status!==status) throw new Error();
      }
    })().catch(()=>{process.exitCode=1}).finally(()=>client.end());'
}
current_image() {
  local id
  id=$(compose ps -q app) || return 1
  [[ -n "$id" ]] || return 1
  docker --host "$host" inspect --format '{{.Image}}' "$id"
}
revision() {
  docker --host "$host" image inspect --format '{{ index .Config.Labels "org.opencontainers.image.revision" }}' "$1"
}
read_running_image() {
  image_id=$(current_image) || fail "실행 중인 운영 앱이 없습니다."
  running=$(revision "$image_id")
  [[ "$running" =~ ^[0-9a-f]{40}$ ]] || running=""
}

# 대기 기록은 같은 검토를 반복하지 않을 때만 쓴다. 승인이나 배포 성공의 근거가 될 수 없다.
read_pending_review() {
  local saved_image saved_commit
  [[ -f "$pending" ]] || return 1
  read -r saved_image saved_commit review_sha review_reason < "$pending" || return 1
  [[ "$saved_image" == "$image_id" && "$saved_commit" == "${running:-unknown}" &&
     "$review_sha" =~ ^[0-9a-f]{40}$ && "$review_sha" != "$running" ]] || return 1
  case "$review_reason" in
    initial|history|schema) return 0 ;;
    *) return 1 ;;
  esac
}
show_review() {
  local description
  case "$1" in
    initial) description="실행 커밋 미확인" ;;
    history) description="커밋 이력 변경" ;;
    schema) description="DB 또는 배포 설정 변경" ;;
  esac
  printf '호환성 승인 대기 (%s) %s · 검토 후 approve에 이 SHA를 지정하면 배포를 시작합니다.\n' "$description" "$2"
}
wait_for_review() {
  local tmp
  tmp=$(mktemp "$state/pending-review.XXXXXX")
  printf '%s %s %s %s\n' "$image_id" "${running:-unknown}" "$sha" "$1" > "$tmp"
  mv "$tmp" "$pending"
  show_review "$1" "$sha"
  exit 0
}
if [[ "$action" == status ]]; then
  compose ps --format '{{.Service}} {{.State}} {{.Health}}'
  db_ready && app_ready || fail "Atlas DB 또는 앱 연결을 확인하세요."
  read_running_image
  printf '실행 이미지 커밋 %s\n' "${running:-기록 없음}"
  if read_pending_review; then show_review "$review_reason" "$review_sha"; fi
  if [[ -d "$state/lock" ]]; then echo "배포 잠금 있음. 실행 중인 작업을 확인하세요."; fi
  if [[ -f "$state/blocked" ]]; then printf '자동 재배포 보류 %s\n' "$(cat "$state/blocked")"; fi
  printf '%s\n' "로컬 DB·앱 응답 정상. 외부 Tunnel과 로그인 후 기록은 별도 확인하세요."
  exit 0
fi
mkdir "$state/lock" 2>/dev/null || fail "다른 운영 작업이 진행 중이거나 잠금이 남아 있습니다."
trap 'rmdir "$state/lock"' EXIT
repo=yellow-pang/it-knowledge-atlas
remote_main() { gh api "repos/$repo/git/ref/heads/main" --jq .object.sha; }
if [[ "$action" != rollback ]]; then read_running_image; fi
if [[ "$action" == auto ]]; then
  sha=$(remote_main) || fail "main 조회 실패"
  [[ "$sha" =~ ^[0-9a-f]{40}$ ]] || fail "main 조회 실패"
  if read_pending_review && [[ "$review_sha" == "$sha" ]]; then
    [[ -n "${ATLAS_SCHEMA_COMPATIBLE:-}" ]] || exit 0
  elif [[ -f "$pending" ]]; then
    rm -f "$pending"
  fi
  if [[ -n "${ATLAS_SCHEMA_COMPATIBLE:-}" && "$ATLAS_SCHEMA_COMPATIBLE" != "$sha" ]]; then fail "지정 커밋이 최신 main과 다릅니다."; fi
fi
db_ready || fail "운영 DB 대상을 확인하세요."
# 마지막 실행 이미지 한 개를 보관한다. 앱만 교체하고 DB 볼륨은 건드리지 않는다.
previous=ita-local:previous
activate() {
  local image=$1
  printf 'services:\n  app:\n    image: %s\n' "$image" |
    compose -f - up --no-build --pull never --no-deps -d --wait --wait-timeout 120 app || return 1
  [[ $(current_image) == "$(docker --host "$host" image inspect --format '{{.Id}}' "$image")" ]] || return 1
  app_ready "${2:-no}"
}
if [[ "$action" == rollback ]]; then
  docker --host "$host" image inspect "$previous" >/dev/null || fail "이전 이미지가 없습니다."
  if current=$(current_image); then revision "$current" > "$state/blocked"; fi
  activate "$previous" || fail "이전 앱 기동 실패. DB는 되돌리지 않았습니다."
  rm -f "$pending"
  exit 0
fi
backup() {
  local directory saved version tree stamp
  [[ -n "${ATLAS_BACKUP_DIR:-}" && -d "$ATLAS_BACKUP_DIR" && -n "${ATLAS_AGE_RECIPIENT:-}" ]] || fail "백업 경로와 age 수신자 공개 키가 필요합니다."
  directory=$(cd "$ATLAS_BACKUP_DIR" && pwd -P)
  [[ "$directory/" != "$root/"* ]] || fail "백업은 저장소 밖에 보관하세요."
  command -v age >/dev/null || fail "age를 준비하세요."
  saved=${running:-${ATLAS_RUNNING_COMMIT:-unknown}}
  if [[ "$saved" != unknown && ! "$saved" =~ ^[0-9a-f]{40}$ ]]; then fail "기존 이미지의 커밋 값을 확인하세요."; fi
  if [[ "$saved" == unknown ]] || ! tree=$(git rev-parse --verify "$saved:content" 2>/dev/null); then
    # 구 이미지에는 커밋 라벨이 없다. 추정하지 않고 실제 이미지와 콘텐츠 지문을 보존한다.
    tree=$(compose exec -T app tar -cf - content | shasum -a 256 | cut -c1-64)
    tree="tar-sha256-$tree"
  fi
  version=$(compose exec -T db psql -XAt -U atlas_owner -d atlas_prod -c 'SHOW server_version_num')
  stamp=$(date -u +%Y%m%dT%H%M%SZ)
  output=$(mktemp -d "$directory/atlas-$stamp-XXXXXX")
  # 디스크에는 암호문만 기록한다. 실패한 디렉터리에는 COMPLETE 표식이 없다.
  compose exec -T db pg_dump -U atlas_owner -d atlas_prod -Fc --exclude-table-data=public.auth_session |
    age -r "$ATLAS_AGE_RECIPIENT" -o "$output/atlas.dump.age"
  (cd "$output" && shasum -a 256 atlas.dump.age > SHA256SUMS)
  printf 'utc=%s\npostgres=%s\ncommit=%s\ncontent=%s\nimage=%s\n' "$stamp" "$version" "$saved" "$tree" "$image_id" > "$output/revision"
  touch "$output/COMPLETE"
  printf '%s\n' "암호화 백업 생성 완료."
}
if [[ "$action" == backup ]]; then backup; exit 0; fi

check_ci() {
  local result
  result=$(gh run list -R "$repo" --workflow ci.yml --branch main --commit "$sha" --event push -L 1 \
    --json headSha,conclusion --jq '.[0] | [.headSha,.conclusion] | join(":")') || fail "main CI 조회 실패"
  [[ "$result" == "$sha:success" ]]
}

if [[ "$action" == auto ]]; then
  [[ "$sha" != "$running" ]] || exit 0
  if [[ -z "${ATLAS_SCHEMA_COMPATIBLE:-}" && -f "$state/blocked" && $(cat "$state/blocked") == "$sha" ]]; then exit 0; fi
  if ! check_ci; then
    [[ -z "${ATLAS_SCHEMA_COMPATIBLE:-}" ]] || fail "지정한 커밋의 CI 성공을 확인하지 못했습니다."
    echo "main CI 성공 대기 $sha"
    exit 0
  fi
  # 실행 중인 개발 폴더와 분리된 저장소를 사용한다. 원격 코드를 호스트에서 실행하지 않는다.
  export GIT_DIR="$state/source.git" GIT_TERMINAL_PROMPT=0
  if [[ ! -d "$GIT_DIR" ]]; then git init --quiet --bare "$GIT_DIR"; fi
  git -c credential.helper= -c 'credential.helper=!gh auth git-credential' fetch --quiet --no-tags \
    "https://github.com/$repo.git" refs/heads/main:refs/remotes/origin/main ||
    fail "main 가져오기 실패. 원격 연결과 커밋 이력을 확인하세요."
  [[ $(git rev-parse FETCH_HEAD) == "$sha" ]] || fail "배포 도중 main이 바뀌었습니다."
  git show "$sha:compose.production.yaml" | cmp - compose.production.yaml || fail "Compose 설정 변경을 검토하고 설치본을 갱신하세요."
  if [[ "${ATLAS_SCHEMA_COMPATIBLE:-}" != "$sha" ]]; then
    [[ -n "$running" ]] || wait_for_review initial
    # Git의 종료 코드 1은 차이가 있음, 그 외의 실패는 다음 주기에 다시 확인할 오류다.
    git merge-base --is-ancestor "$running" "$sha" || {
      [[ $? == 1 ]] || fail "커밋 이력 조회 실패"
      wait_for_review history
    }
    git diff --quiet "$running" "$sha" -- migrations scripts/deploy .env.production.example || {
      [[ $? == 1 ]] || fail "DB·배포 설정 변경 조회 실패"
      wait_for_review schema
    }
  fi
else
  [[ $(git branch --show-current) == main && -z $(git status --porcelain) ]] || fail "깨끗한 main 체크아웃에서만 갱신합니다."
  sha=$(git rev-parse HEAD)
  [[ $(remote_main) == "$sha" ]] && check_ci || fail "최신 main의 성공한 push CI가 필요합니다."
  [[ "${ATLAS_SCHEMA_COMPATIBLE:-}" == "$sha" ]] || fail "이전 앱 호환성을 확인하세요."
  [[ "$sha" != "$running" ]] || exit 0
fi
target="ita-local:$sha"
printf '%s 배포 준비 %s\n' "$(date -u +%FT%TZ)" "$sha"
# 빌드·백업·기동 실패나 수동 복귀 시 같은 커밋을 무한 재배포하지 않는다.
printf '%s\n' "$sha" > "$state/blocked"
rm -f "$pending"
git archive "$sha" | docker --host "$host" build --label "org.opencontainers.image.revision=$sha" -t "$target" -
[[ $(revision "$target") == "$sha" ]] || fail "빌드한 이미지의 커밋이 다릅니다."
backup
if [[ "$action" == auto ]]; then
  bash scripts/restore-copy.sh --confirm "$output" "$ATLAS_RESTORE_KEY"
fi
[[ $(current_image) == "$image_id" && $(remote_main) == "$sha" ]] && check_ci || fail "운영 앱 또는 main과 CI 상태가 바뀌었습니다."
docker --host "$host" image tag "$image_id" "$previous"
printf 'services:\n  migrate:\n    image: %s\n' "$target" |
  compose -f - run -T --no-deps --pull never --rm migrate
if ! activate "$target" yes; then
  activate "$previous" || fail "신규·이전 앱 모두 기동 실패. DB는 되돌리지 않았습니다."
  fail "신규 앱 기동 실패로 이전 앱을 다시 실행했습니다. DB는 되돌리지 않았습니다."
fi
rm -f "$state/blocked"
printf '앱 갱신 완료 %s\n' "$sha"
