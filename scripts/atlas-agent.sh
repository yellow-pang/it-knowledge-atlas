#!/bin/bash
# 사용자가 검토해 설치한 스크립트만 Mac에서 실행한다. main의 코드는 Docker 빌드로 전달한다.
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
root=$(pwd -P)
base="$HOME/Library/Application Support/ITKnowledgeAtlas"
agent="$base/agent"
label=local.it-knowledge-atlas.deploy
domain="gui/$(id -u)"
plist="$HOME/Library/LaunchAgents/$label.plist"
fail() { echo "$*" >&2; exit 1; }
loaded() { launchctl print "$domain/$label" >/dev/null 2>&1; }
case "${1:-}" in
  prepare)
    [[ ! -e "$base/state/lock" ]] && ! loaded || fail "진행 중인 배포가 끝난 후 자동 실행을 중지하세요."
    [[ -f .env.production && ! -L .env.production ]] || fail "운영 환경 파일이 필요합니다."
    [[ -z $(git status --porcelain -- scripts/atlas-agent.sh scripts/atlas-ops.sh scripts/restore-copy.sh compose.production.yaml) ]] || fail "설치할 운영 도구 변경을 먼저 커밋하세요."
    for tool in docker gh age age-keygen; do command -v "$tool" >/dev/null || fail "$tool 설치가 필요합니다."; done
    mkdir -p "$base"/{backups,keys,state} "$agent/scripts"
    if [[ ! -s "$base/keys/backup.agekey" ]]; then
      [[ ! -e "$base/keys/recipient" ]] || fail "기존 복호화 키를 확인하세요."
      age-keygen -o "$base/keys/backup.agekey" 2>/dev/null
    fi
    age-keygen -y "$base/keys/backup.agekey" > "$base/keys/recipient"
    cp scripts/{atlas-ops,atlas-agent,restore-copy}.sh "$agent/scripts/"
    cp compose.production.yaml "$agent/"
    printf '%s\n' "$root/.env.production" > "$agent/env-path"
    git rev-parse HEAD > "$agent/controller"
    echo "자동 배포 도구 설치 완료. 아직 예약 실행하지 않습니다."
    ;;
  start)
    [[ -f "$agent/controller" ]] || fail "prepare를 먼저 실행하세요."
    if loaded; then echo "이미 실행 중입니다."; exit 0; fi
    mkdir -p "$HOME/Library/LaunchAgents"
    file="$base/state/job.plist"
    printf '{}\n' > "$file"
    plutil -convert xml1 "$file"
    plutil -insert Label -string "$label" "$file"
    plutil -insert ProgramArguments -json '["/bin/bash"]' "$file"
    plutil -insert ProgramArguments.1 -string "$agent/scripts/atlas-agent.sh" "$file"
    plutil -insert ProgramArguments.2 -string poll "$file"
    plutil -insert EnvironmentVariables -json '{"PATH":"/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin","GH_PROMPT_DISABLED":"1"}' "$file"
    plutil -insert RunAtLoad -bool YES "$file"
    plutil -insert StartInterval -integer 180 "$file"
    plutil -insert StandardOutPath -string "$base/state/agent.log" "$file"
    plutil -insert StandardErrorPath -string "$base/state/agent.log" "$file"
    plutil -lint "$file"
    cp "$file" "$plist"
    launchctl bootstrap "$domain" "$plist"
    ;;
  stop)
    [[ ! -e "$base/state/lock" ]] || fail "배포 중에는 중지할 수 없습니다."
    if loaded; then launchctl bootout "$domain/$label"; fi
    if [[ -f "$plist" ]]; then mv "$plist" "$base/state/disabled.plist"; fi
    ;;
  poll|approve|status|backup|rollback)
    [[ -f "$agent/env-path" ]] || fail "prepare를 먼저 실행하세요."
    export ATLAS_ENV_FILE ATLAS_AGE_RECIPIENT
    ATLAS_ENV_FILE=$(cat "$agent/env-path")
    ATLAS_AGE_RECIPIENT=$(cat "$base/keys/recipient")
    export ATLAS_BACKUP_DIR="$base/backups" ATLAS_RESTORE_KEY="$base/keys/backup.agekey"
    unset ATLAS_SCHEMA_COMPATIBLE ATLAS_RUNNING_COMMIT
    ops="$agent/scripts/atlas-ops.sh"
    case "$1" in
      status)
        if loaded; then echo "자동 배포 활성"; else echo "자동 배포 중지"; fi
        echo "설치한 도구 $(cat "$agent/controller")"
        exec /bin/bash "$ops" status ;;
      backup|rollback)
        export GIT_DIR="$base/state/source.git"
        exec /bin/bash "$ops" "$1" "${2:-}" ;;
      approve)
        [[ "${2:-}" =~ ^[0-9a-f]{40}$ ]] || fail "호환성을 검토한 main 커밋 전체 해시가 필요합니다."
        export ATLAS_SCHEMA_COMPATIBLE=$2 ;;
    esac
    exec /bin/bash "$ops" auto --confirm
    ;;
  *) fail "사용법: bash scripts/atlas-agent.sh prepare | approve <SHA> | start | stop | status | poll | backup --confirm | rollback --confirm" ;;
esac
