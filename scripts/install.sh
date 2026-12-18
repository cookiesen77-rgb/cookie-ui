#!/usr/bin/env bash
# 把 skill 软链进各 agent 的用户级 skill 目录；可重复执行。
#   scripts/install.sh                  链接本仓库 skills/ 下的全部 skill
#   scripts/install.sh <skills-dir>...  链接指定目录下的全部 skill（项目层仓库复用本脚本）
# 只链三处，其余工具靠它们自带的发现规则覆盖，多链会让同名 skill 重复加载：
#   ~/.claude/skills  → Claude Code、opencode、omp
#   ~/.agents/skills  → Codex、pi、omp
#   ~/.gemini/skills  → Gemini CLI
set -euo pipefail

if [[ $# -eq 0 ]]; then
  set -- "$(cd "$(dirname "$0")/../skills" && pwd)"
fi

for root in "$@"; do
  root="$(cd "$root" && pwd)"
  for src in "$root"/*/; do
    src="${src%/}"
    [[ -f "$src/SKILL.md" ]] || continue
    name="$(basename "$src")"
    for dir in "$HOME/.claude/skills" "$HOME/.agents/skills" "$HOME/.gemini/skills"; do
      mkdir -p "$dir"
      target="$dir/$name"
      if [[ -e "$target" && ! -L "$target" ]]; then
        echo "ERROR: $target 已存在且不是软链，先手动处理" >&2
        exit 1
      fi
      ln -sfn "$src" "$target"
      echo "linked $target -> $src"
    done
  done
done
