#!/bin/bash
# 임시 Git 저장소와 가짜 GitHub·Docker만 사용한다. 실제 설정이나 DB를 읽지 않는다.
set -euo pipefail
sandbox=$(mktemp -d)
trap 'rm -rf "$sandbox"' EXIT
export HOME="$sandbox/home" PATH="$sandbox/bin:$PATH"
unset DOCKER_HOST DOCKER_CONTEXT GIT_DIR GIT_WORK_TREE ATLAS_SCHEMA_COMPATIBLE ATLAS_ENV_FILE
export ATLAS_BACKUP_DIR="$sandbox/backups" ATLAS_AGE_RECIPIENT=test ATLAS_RESTORE_KEY=test
export fixture="$sandbox/remote" trace="$sandbox/steps" checks="$sandbox/checks"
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
  echo main >> "$checks"
  [[ -z ${bad_main:-} ]] || exit 1
  if [[ -n ${superseded:-} ]] && grep -q restore "$trace"; then echo "$running_sha"; else echo "$target_sha"; fi
else
  echo ci >> "$checks"
  [[ -z ${bad_ci:-} ]] || exit 1
  echo "$target_sha:${ci:-success}"
fi
EOF
export real_git
real_git=$(command -v git)
cat > "$sandbox/bin/git" <<'EOF'
#!/bin/bash
case " $* " in
  *" fetch "*) echo fetch >> "$checks" ;;
  *" diff "*) echo diff >> "$checks"; if [[ -n ${bad_diff:-} ]]; then exit 2; fi ;;
esac
exec "$real_git" "$@"
EOF
cat > "$sandbox/bin/docker" <<'EOF'
#!/bin/bash
case "$*" in
  "context inspect"*) echo unix:///mock ;;
  *" ps --format "*) echo 'app running healthy' ;;
  *" ps -q app") echo app ;;
  *" image inspect --format"*".Id"*|*" inspect --format"*".Image"*) echo "${mock_image:-mock-image}" ;;
  *" image inspect "*"ita-local:"*) echo "$target_sha" ;;
  *" image inspect "*) echo "$running_sha" ;;
  *" image tag "*) ;;
  *" build "*) cat >/dev/null; echo build >> "$trace" ;;
  *" psql "*"SHOW server"*) echo 160011 ;;
  *" psql "*) echo db >> "$checks"; echo t ;;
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
bad_ci=1 expect_failure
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

expect_review() {
  if ! poll > "$sandbox/messages" 2>&1 ||
     [[ $(grep -c '승인 대기' "$sandbox/messages") != 1 ]] || ! grep -q "$target_sha" "$sandbox/messages"; then
    echo "승인 대기 안내를 한 번 표시해야 합니다. $target_sha" >&2
    cat "$sandbox/messages" >&2
    exit 1
  fi
  steps ""
}
# 같은 조합이면 main을 한 번 조회하고 DB·CI·Git 검사와 중복 출력을 생략한다.
expect_quiet_poll() {
  : > "$checks"
  if ! poll > "$sandbox/messages" 2>&1 || [[ -s "$sandbox/messages" || $(cat "$checks") != main ]]; then
    echo "같은 승인 대기에서 예상하지 않은 출력 또는 검사" >&2
    cat "$sandbox/messages" "$checks" >&2
    exit 1
  fi
  steps ""
}
previous_sha=$target_sha
mkdir "$fixture/migrations"
echo migration > "$fixture/migrations/change.js"
target_sha=$(snapshot)
# 비교 실패는 승인 대기로 기록하지 않아야 다음 실행에서 검토를 요청한다.
bad_diff=1 expect_failure
expect_review
status=$(bash scripts/atlas-ops.sh status)
[[ "$status" == *"승인 대기"* && "$status" == *"$target_sha"* ]]
bad_main=1 expect_failure
expect_quiet_poll

# 이미지 ID, 실행 커밋, 원격 main 중 하나만 바뀌어도 재검토한다.
export mock_image=rebuilt
expect_review
running_sha=$previous_sha
expect_review
stale_sha=$target_sha
echo update >> "$fixture/app"
target_sha=$(snapshot)
expect_review

# 대기 기록으로 승인 대상·CI·설치한 Compose 검사를 건너뛸 수 없다.
ATLAS_SCHEMA_COMPATIBLE="$stale_sha" expect_failure
ATLAS_SCHEMA_COMPATIBLE="$target_sha" ci=failure expect_failure
echo changed > compose.production.yaml
ATLAS_SCHEMA_COMPATIBLE="$target_sha" expect_failure
cp "$fixture/compose.production.yaml" .
expect_quiet_poll
ATLAS_SCHEMA_COMPATIBLE="$target_sha" poll
steps "build backup restore migrate activate"
status=$(bash scripts/atlas-ops.sh status)
[[ "$status" != *"승인 대기"* ]]

# 라벨 없는 첫 배포도 대기한다. main 변경 뒤 이전 승인을 거부하면서 대기 표시도 정리한다.
running_sha="" expect_review
running_sha="" expect_quiet_poll
stale_sha=$target_sha
target_sha=$running_sha
running_sha="" ATLAS_SCHEMA_COMPATIBLE="$stale_sha" expect_failure
status=$(running_sha="" bash scripts/atlas-ops.sh status)
[[ "$status" != *"승인 대기"* ]]
steps ""
echo '승인 대기와 배포 순서, 실패 시 보존 확인'
