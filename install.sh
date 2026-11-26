#!/usr/bin/env bash
set -euo pipefail

TARGET="."
DRY_RUN=0

usage() {
  cat <<'EOF'
Usage: install.sh [--target <dir>] [--dry-run] [--help]

Copies .agents/skills, .agents/rules, .agents/agents, and MCP example templates
into <target>/.agents without overwriting an existing mcp_config.json.
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)
      TARGET="${2:-}"
      if [[ -z "$TARGET" ]]; then
        echo "Error: --target requires a directory argument" >&2
        exit 1
      fi
      shift 2
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC_AGENTS="${SCRIPT_DIR}/.agents"
DEST_AGENTS="${TARGET%/}/.agents"

if [[ ! -d "$SRC_AGENTS" ]]; then
  echo "Error: source .agents directory not found at $SRC_AGENTS" >&2
  exit 1
fi

echo "Installing Craft Anything Agents (.agents) -> $DEST_AGENTS"

run_or_echo() {
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "[DryRun] $*"
  else
    "$@"
  fi
}

run_or_echo mkdir -p "$DEST_AGENTS"

for dir in skills rules agents; do
  if [[ ! -d "${SRC_AGENTS}/${dir}" ]]; then
    echo "Error: missing source directory ${SRC_AGENTS}/${dir}" >&2
    exit 1
  fi
  run_or_echo mkdir -p "${DEST_AGENTS}/${dir}"
  run_or_echo cp -R "${SRC_AGENTS}/${dir}/." "${DEST_AGENTS}/${dir}/"
done

for tpl in mcp_config.headless.example.json mcp_config.bridge.example.json; do
  if [[ ! -f "${SRC_AGENTS}/${tpl}" ]]; then
    echo "Error: missing template ${SRC_AGENTS}/${tpl}" >&2
    exit 1
  fi
  run_or_echo cp "${SRC_AGENTS}/${tpl}" "${DEST_AGENTS}/${tpl}"
done

echo "Done. Next: run /setup-artcraft or copy an mcp_config.*.example.json template to mcp_config.json."
