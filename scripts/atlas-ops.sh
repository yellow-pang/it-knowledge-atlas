#!/usr/bin/env bash
# Mac mini의 기존 Atlas 프로젝트에서만 수동 실행한다. 환경 파일을 source하지 않는다.
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
root=$(pwd -P)
fail() { printf '%s\n' "$*" >&2; exit 1; }
action=${1:-help}
case "$action" in
  status) ;;
  backup|release|rollback) [[ "${2:-}" == --confirm ]] || fail "실행할 작업과 --confirm을 지정하세요." ;;
  *) fail "사용법: bash scripts/atlas-ops.sh status | backup --confirm | release --confirm | rollback --confirm" ;;
esac
[[ -f .env.production && ! -L .env.production ]] || fail "운영 환경 파일이 필요합니다."
[[ -z "${DOCKER_HOST:-}" && -z "${DOCKER_CONTEXT:-}" ]] || fail "Docker 원격 재지정을 해제하세요."
host=$(docker context inspect --format '{{.Endpoints.docker.Host}}')
[[ "$host" == unix:///* ]] || fail "로컬 Docker 컨텍스트가 필요합니다."
unset POSTGRES_PASSWORD APP_DB_PASSWORD APP_ORIGIN AUTH_USERNAME AUTH_PASSWORD_HASH AUTH_SESSION_DAYS ATLAS_PORT COMPOSE_PROJECT_NAME
compose() {
  docker --host "$host" compose -p it-knowledge-atlas-prod --env-file .env.production -f compose.production.yaml "$@"
}
db_ready() {
  [[ $(compose exec -T db psql -XAt -v ON_ERROR_STOP=1 -U atlas_owner -d atlas_prod -c \
    "SELECT current_database()='atlas_prod' AND current_user='atlas_owner' AND to_regclass('public.learning_state') IS NOT NULL") == t ]]
}
app_ready() {
  compose exec -T app node -e '
    const pg = require("pg");
    const client = new pg.Client({connectionString:process.env.DATABASE_URL,connectionTimeoutMillis:3000});
    (async () => {
      await client.connect();
      await client.query("SELECT concept_id FROM learning_state LIMIT 0");
      const url = "http://127.0.0.1:3002";
      for (const [path,status] of [["/api/health",200],["/login",200],["/api/reviews",401]]) {
        const response = await fetch(url+path, {redirect:"manual",signal:AbortSignal.timeout(5000),
          ...(path==="/api/reviews" ? {method:"POST",headers:{Origin:process.env.APP_ORIGIN}} : {})});
        if(response.status!==status) throw new Error();
      }
    })().catch(()=>{process.exitCode=1}).finally(()=>client.end());'
}
if [[ "$action" == status ]]; then
  compose ps --format '{{.Service}} {{.State}} {{.Health}}'
  db_ready && app_ready || fail "Atlas DB 또는 앱 연결을 확인하세요."
  printf '%s\n' "로컬 DB·앱 응답 정상. 외부 Tunnel과 로그인 후 기록은 별도 확인하세요."
  exit 0
fi
db_ready || fail "운영 DB 대상을 확인하세요."
# 마지막 실행 이미지 한 개를 보관한다. 앱만 교체하고 DB 볼륨은 건드리지 않는다.
previous=ita-local:previous
activate() {
  local image=$1
  printf 'services:\n  app:\n    image: %s\n' "$image" |
    compose -f - up --no-build --pull never --no-deps -d --wait app || return 1
  app_ready
}
if [[ "$action" == rollback ]]; then
  docker --host "$host" image inspect "$previous" >/dev/null || fail "이전 이미지가 없습니다."
  activate "$previous" || fail "이전 앱 기동 실패. DB는 되돌리지 않았습니다."
  exit 0
fi
current=$(compose ps -q app)
[[ -n "$current" ]] || fail "이 스크립트는 기존 운영 앱 갱신 전용입니다."
image_id=$(docker --host "$host" inspect --format '{{.Image}}' "$current")
backup() {
  local directory saved version tree stamp
  [[ -n "${ATLAS_BACKUP_DIR:-}" && -d "$ATLAS_BACKUP_DIR" && -n "${ATLAS_AGE_RECIPIENT:-}" ]] || fail "외부 백업 경로와 age 수신자 공개 키가 필요합니다."
  directory=$(cd "$ATLAS_BACKUP_DIR" && pwd -P)
  [[ "$directory/" != "$root/"* ]] || fail "백업은 저장소 밖에 보관하세요."
  command -v age >/dev/null || fail "age를 준비하세요."
  saved=$(docker --host "$host" image inspect --format '{{ index .Config.Labels "org.opencontainers.image.revision" }}' "$image_id")
  if [[ ! "$saved" =~ ^[0-9a-f]{40}$ ]]; then saved=${ATLAS_RUNNING_COMMIT:-}; fi
  [[ "$saved" =~ ^[0-9a-f]{40}$ ]] || fail "기존 이미지의 배포 커밋 전체 해시를 ATLAS_RUNNING_COMMIT으로 지정하세요."
  tree=$(git rev-parse --verify "$saved:content")
  version=$(compose exec -T db psql -XAt -U atlas_owner -d atlas_prod -c 'SHOW server_version_num')
  stamp=$(date -u +%Y%m%dT%H%M%SZ)
  output=$(mktemp -d "$directory/atlas-$stamp-XXXXXX")
  # 디스크에는 암호문만 기록한다. 실패한 디렉터리에는 COMPLETE 표식이 없다.
  compose exec -T db pg_dump -U atlas_owner -d atlas_prod -Fc --exclude-table-data=public.auth_session |
    age -r "$ATLAS_AGE_RECIPIENT" -o "$output/atlas.dump.age"
  (cd "$output" && shasum -a 256 atlas.dump.age > SHA256SUMS)
  printf 'utc=%s\npostgres=%s\ncommit=%s\ncontent=%s\nimage=%s\n' "$stamp" "$version" "$saved" "$tree" "$image_id" > "$output/revision"
  touch "$output/COMPLETE"
  printf '%s\n' "암호화 백업 생성 완료. 외부 사본 복원은 별도 확인하세요."
}
if [[ "$action" == backup ]]; then backup; exit 0; fi

[[ $(git branch --show-current) == main && -z $(git status --porcelain) ]] || fail "깨끗한 main 체크아웃에서만 갱신합니다."
sha=$(git rev-parse HEAD)
repo=yellow-pang/it-knowledge-atlas
[[ $(gh api "repos/$repo/commits/main" --jq .sha) == "$sha" ]] || fail "원격 main과 다른 커밋입니다."
[[ $(gh run list -R "$repo" --workflow ci.yml --branch main --commit "$sha" --event push -L 1 --json conclusion --jq '.[0].conclusion') == success ]] || fail "해당 main의 성공한 push CI가 필요합니다."
[[ "${ATLAS_SCHEMA_COMPATIBLE:-}" == "$sha" ]] || fail "이전 앱 호환성을 검토한 커밋을 ATLAS_SCHEMA_COMPATIBLE로 지정하세요."
target="ita-local:$sha"
git archive "$sha" | docker --host "$host" build --label "org.opencontainers.image.revision=$sha" -t "$target" -
docker --host "$host" image tag "$image_id" "$previous"
backup
printf 'services:\n  migrate:\n    image: %s\n' "$target" |
  compose -f - run -T --no-deps --pull never --rm migrate
if ! activate "$target"; then
  activate "$previous" || fail "신규·이전 앱 모두 기동 실패. DB는 되돌리지 않았습니다."
  fail "신규 앱 기동 실패로 이전 앱을 다시 실행했습니다. DB는 되돌리지 않았습니다."
fi
printf '앱 갱신 완료 %s\n' "$sha"
