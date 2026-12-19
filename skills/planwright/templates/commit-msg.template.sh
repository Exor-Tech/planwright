#!/bin/sh
# planwright: remove AI-agent co-author trailers and "generated with" lines.
# Human Co-authored-by trailers are kept. Review the patterns for your agents.
msg_file="$1"
tmp="$(mktemp)" || exit 1
agents='(claude|anthropic|openai|codex|copilot|gemini|cursor|devin|aider|cline|windsurf|codeium)'
grep -v -i -E \
  -e "^co-authored-by:[[:space:]]*${agents}([^[:alnum:]]|\$)" \
  -e "^co-authored-by:.*<[^>]*(noreply@(anthropic|openai)\\.com|copilot@users\\.noreply\\.github\\.com)>" \
  -e "^[^[:alnum:]]*generated (with|by) \\[?(claude code|codex|copilot|gemini|cursor)" \
  "$msg_file" > "$tmp"
cat "$tmp" > "$msg_file"
rm -f "$tmp"
exit 0
