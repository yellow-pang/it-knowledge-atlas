#!/usr/bin/env bash
# 외부 암호문을 새 로컬 컨테이너에서만 복원한다. 기존 서버 주소와 DB 이름은 입력받지 않는다.
set -euo pipefail
umask 077
[[ $# == 3 && "$1" == --confirm && -d "$2" && -f "$3" ]] || {
  echo '사용법: bash scripts/restore-copy.sh --confirm <백업 디렉터리> <age 키 파일>' >&2
  exit 1
}
[[ -z "${DOCKER_HOST:-}" && -z "${DOCKER_CONTEXT:-}" ]]
host=$(docker context inspect --format '{{.Endpoints.docker.Host}}')
[[ "$host" == unix:///* ]]
archive="$2/atlas.dump.age"
[[ -f "$2/COMPLETE" && -s "$archive" && -f "$2/revision" ]]
[[ $(shasum -a 256 "$archive" | cut -c1-64) == $(cut -c1-64 "$2/SHA256SUMS") ]]
export POSTGRES_PASSWORD=$(openssl rand -hex 32)
db=$(docker --host "$host" run --rm -d --network none -e POSTGRES_PASSWORD -e POSTGRES_DB=atlas_restore -v /var/lib/postgresql/data postgres:16.11-alpine)
unset POSTGRES_PASSWORD
[[ "$db" =~ ^[a-f0-9]{64}$ ]]
trap 'docker --host "$host" stop "$db" >/dev/null' EXIT
run() { docker --host "$host" exec -i "$db" "$@"; }
for ((i=0;i<60;i++)); do
  if run pg_isready -h 127.0.0.1 -U postgres >/dev/null; then break; fi
  sleep 1
done
# pg_restore의 오류 본문에는 원본 값이 포함될 수 있다.
if ! age -d -i "$3" "$archive" | run pg_restore --single-transaction --no-owner --no-acl -U postgres -d atlas_restore 2>/dev/null; then
  echo '격리 복원 실패. 암호문·키와 PostgreSQL 버전을 확인하세요.' >&2
  exit 1
fi
run psql -Xq -U postgres -d atlas_restore -v ON_ERROR_STOP=1 <<'SQL'
DO $$
BEGIN
  IF EXISTS (SELECT FROM learning_state s WHERE NOT EXISTS (
    SELECT FROM review_event r WHERE r.concept_id=s.concept_id
    AND r.reviewed_at=s.last_reviewed_at AND r.next_review_date=s.next_review_date
  )) OR EXISTS (SELECT FROM auth_session) THEN
    RAISE EXCEPTION '복원 결과가 일치하지 않습니다.';
  END IF;
END $$;
SQL
echo '격리 복원·이력 참조 확인 완료. 운영 DB는 변경하지 않았습니다. 앱 조회 대조는 별도 단계입니다.'
