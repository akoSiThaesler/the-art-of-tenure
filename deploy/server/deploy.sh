#!/bin/sh
# Delivers one container image to the shared URL, with rollback.
#
#   deploy.sh deploy <version> <image>   start <image> as <version>
#   deploy.sh rollback                   start the previously delivered version again
#   deploy.sh status                     print the running version
#
# The CI deploy key is restricted to this script (forced command), so the
# arguments may also arrive in SSH_ORIGINAL_COMMAND.
set -eu
set -f
umask 077

BASE=/root/tenure
STATE="$BASE/state"
LOG="$BASE/releases.log"
cd "$BASE"
mkdir -p "$STATE"

if [ "$#" -eq 0 ] && [ -n "${SSH_ORIGINAL_COMMAND:-}" ]; then
  # shellcheck disable=SC2086 # word splitting is intended, globbing is off
  set -- $SSH_ORIGINAL_COMMAND
fi
case "${1:-}" in */deploy.sh) shift ;; esac

. "$BASE/.env"

die() { echo "ERROR: $*" >&2; exit 1; }
matches() { printf '%s' "$1" | grep -Eq "$2"; }

compose() {
  docker compose --progress quiet --env-file "$BASE/.env" --env-file "$STATE/current.env" -f "$BASE/compose.yml" "$@"
}

read_var() { # file name
  [ -f "$1" ] && sed -n "s/^$2=//p" "$1" || true
}

healthy() { # version
  # Checked from inside the proxy container, so the host needs no extra tools.
  # The public HTTPS check runs in the Deploy workflow.
  i=0
  while [ "$i" -lt 30 ]; do
    if compose exec -T caddy wget -qO- -T 5 "http://game:8080/version.json" 2>/dev/null \
         | grep -q "\"version\": *\"$1\"" \
       && compose exec -T caddy wget -qO /dev/null -T 5 "http://game:8080/" 2>/dev/null; then
      return 0
    fi
    i=$((i + 1)); sleep 2
  done
  return 1
}

start() { # version image
  printf 'TENURE_VERSION=%s\nTENURE_IMAGE=%s\n' "$1" "$2" > "$STATE/current.env"
  compose up -d --remove-orphans
}

cmd_deploy() {
  [ "$#" -eq 2 ] || die "usage: deploy <version> <image>"
  version=$1; image=$2
  matches "$version" '^[A-Za-z0-9._-]{1,64}$' || die "invalid version"
  matches "$image" '^[a-z0-9][a-z0-9./_:-]{0,200}(@sha256:[0-9a-f]{64})?$' || die "invalid image"

  docker image inspect "$image" >/dev/null 2>&1 || docker pull -q "$image" >/dev/null \
    || die "cannot pull $image"

  prev_version=$(read_var "$STATE/current.env" TENURE_VERSION)
  prev_image=$(read_var "$STATE/current.env" TENURE_IMAGE)
  [ -f "$STATE/current.env" ] && cp "$STATE/current.env" "$STATE/previous.env.next"

  start "$version" "$image"
  if healthy "$version"; then
    [ -f "$STATE/previous.env.next" ] && mv "$STATE/previous.env.next" "$STATE/previous.env"
    printf '%s\tversion=%s\timage=%s\treplaces=%s\n' \
      "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$version" "$image" "${prev_version:-none}" >> "$LOG"
    echo "DEPLOYED_VERSION=$version"
    echo "PREVIOUS_VERSION=${prev_version:-none}"
    return 0
  fi

  echo "Version $version is not healthy, restoring ${prev_version:-nothing}" >&2
  rm -f "$STATE/previous.env.next"
  if [ -n "$prev_image" ]; then
    start "$prev_version" "$prev_image"
    healthy "$prev_version" || echo "WARNING: previous version $prev_version is not healthy either" >&2
  else
    compose down
    rm -f "$STATE/current.env"
  fi
  exit 1
}

cmd_rollback() {
  [ -f "$STATE/previous.env" ] || die "no previous version recorded"
  version=$(read_var "$STATE/previous.env" TENURE_VERSION)
  image=$(read_var "$STATE/previous.env" TENURE_IMAGE)
  cmd_deploy "$version" "$image"
}

cmd_status() {
  echo "RUNNING_VERSION=$(read_var "$STATE/current.env" TENURE_VERSION)"
  echo "RUNNING_IMAGE=$(read_var "$STATE/current.env" TENURE_IMAGE)"
}

case "${1:-}" in
  deploy) shift; cmd_deploy "$@" ;;
  rollback) cmd_rollback ;;
  status) cmd_status ;;
  *) die "usage: deploy.sh deploy <version> <image> | rollback | status" ;;
esac
