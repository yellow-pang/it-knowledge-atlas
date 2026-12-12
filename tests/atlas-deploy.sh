#!/bin/bash
# 임시 Git 저장소와 가짜 GitHub·Docker만 사용한다. 실제 설정이나 DB를 읽지 않는다.
set -euo pipefail
sandbox=$(mktemp -d)
trap 'rm -rf "$sandbox"' EXIT
export HOME="$sandbox/home" PATH="$sandbox/bin:$PATH"
unset DOCKER_HOST DOCKER_CONTEXT GIT_DIR GIT_WORK_TREE ATLAS_SCHEMA_COMPATIBLE ATLAS_ENV_FILE
export ATLAS_BACKUP_DIR="$sandbox/backups" ATLAS_AGE_RECIPIENT=test ATLAS_RESTORE_KEY=test
export fixture="$sandbox/remote" trace="$sandbox/steps"
mkdir -p "$HOME" "$sandbox/bin" "$sandbox/local/scripts" "$ATLAS_BACKUP_DIR" "$fixture/content"
cp scripts/atlas-ops.sh "$sandbox/local/scripts/"
cd "$sandbox/local"
touch .env.production compose.production.yaml "$trace"
cp compose.production.yaml "$fixture/"
echo example > "$fixture/content/example"
git init -q -b main "$fixture"
git config --global url."file://$fixture".insteadOf https://github.com/yellow-pang/it-knowledge-atlas.git
snapshot() {
  git -C "$fixture" add .
  git -C "$fixture" -c user.name=test -c user.email=test@example.invalid commit -qm fixture
  git -C "$fixture" rev-parse HEAD
}
export running_sha target_sha
running_sha=$(snapshot)
echo example > "$fixture/app"
target_sha=$(snapshot)
cat > "$sandbox/bin/gh" <<'EOF'
#!/bin/bash
if [[ $1 == api ]]; then
  if [[ -n ${superseded:-} ]] && grep -q restore "$trace"; then echo "$running_sha"; else echo "$target_sha"; fi
else
  echo "$target_sha:${ci:-success}"
fi
EOF
cat > "$sandbox/bin/docker" <<'EOF'
#!/bin/bash
case "$*" in
  "context inspect"*) echo unix:///mock ;;
  *" ps -q app") echo app ;;
  *" image inspect --format"*".Id"*|*" inspect --format"*".Image"*) echo mock-image ;;
  *" image inspect "*"ita-local:"*) echo "$target_sha" ;;
  *" image inspect "*) echo "$running_sha" ;;
  *" image tag "*) ;;
  *" build "*) cat >/dev/null; echo build >> "$trace" ;;
  *" psql "*"SHOW server"*) echo 160011 ;;
  *" psql "*) echo t ;;
  *" pg_dump "*) echo dump; echo backup >> "$trace" ;;
  *" run "*" migrate") cat >/dev/null; echo migrate >> "$trace" ;;
  *" up "*" app") if grep -q previous; then echo rollback; else echo activate; fi >> "$trace" ;;
  *" app node "*) [[ -z ${bad_app:-} || "$*" != *CHECK_NEW=yes* ]] ;;
  *) echo "unknown docker operation" >&2; exit 1 ;;
esac
EOF
cat > "$sandbox/bin/age" <<'EOF'
#!/bin/bash
cat > "$4"
EOF
chmod +x "$sandbox/bin/"*
echo 'echo restore >> "$trace"; test -z "${bad_backup:-}"' > scripts/restore-copy.sh
poll() { bash scripts/atlas-ops.sh auto --confirm; }
expect_failure() { if poll; then echo "expected deployment to stop" >&2; exit 1; fi; }
steps() {
  [[ $(paste -sd ' ' "$trace") == "$1" ]] || { cat "$trace"; exit 1; }
  : > "$trace"
}
ci=failure poll
running_sha="$target_sha" poll
steps ""
bad_backup=1 expect_failure
steps "build backup restore"
poll
steps ""
ATLAS_SCHEMA_COMPATIBLE="$target_sha" superseded=1 expect_failure
steps "build backup restore"
ATLAS_SCHEMA_COMPATIBLE="$target_sha" bad_app=1 expect_failure
steps "build backup restore migrate activate rollback"
ATLAS_SCHEMA_COMPATIBLE="$target_sha" poll
steps "build backup restore migrate activate"
mkdir "$fixture/migrations"
echo migration > "$fixture/migrations/change.js"
target_sha=$(snapshot)
expect_failure
steps ""
echo '배포 순서와 실패 시 보존 확인'
