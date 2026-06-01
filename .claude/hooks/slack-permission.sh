#!/bin/bash
# Claude Code 도구 실행 전 권한 요청 → Slack 알림
# ~/.claude/hooks/slack-permission.sh
# 이 스크립트는 PreToolUse hook에서 호출됩니다.

SLACK_WEBHOOK_URL="${CLAUDE_SLACK_WEBHOOK_URL:-YOUR_WEBHOOK_URL}"

if [ "$SLACK_WEBHOOK_URL" = "YOUR_WEBHOOK_URL" ]; then
  exit 0
fi

INPUT=$(cat)

TOOL_NAME=$(echo "$INPUT" | jq -r '.tool_name // "Unknown"')
SESSION_ID=$(echo "$INPUT" | jq -r '.session_id // ""' | cut -c1-8)
CWD=$(echo "$INPUT" | jq -r '.cwd // ""')
PROJECT=$(basename "$CWD")

# 민감한 도구만 알림 (Bash, Write, Edit 등 파일시스템/실행 도구)
SENSITIVE_TOOLS="Bash|Write|Edit|MultiEdit|WebFetch|WebSearch|computer"

if ! echo "$TOOL_NAME" | grep -qE "$SENSITIVE_TOOLS"; then
  exit 0
fi

# 도구별 아이콘 및 설명
case "$TOOL_NAME" in
  "Bash")
    EMOJI="💻"
    COMMAND_PREVIEW=$(echo "$INPUT" | jq -r '.tool_input.command // ""' | head -c 120)
    DETAIL="명령어: \`${COMMAND_PREVIEW}\`"
    ;;
  "Write")
    EMOJI="📝"
    FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // ""')
    DETAIL="파일 생성/덮어쓰기: \`${FILE_PATH}\`"
    ;;
  "Edit"|"MultiEdit")
    EMOJI="✏️"
    FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // ""')
    DETAIL="파일 수정: \`${FILE_PATH}\`"
    ;;
  "WebFetch"|"WebSearch")
    EMOJI="🌐"
    URL=$(echo "$INPUT" | jq -r '.tool_input.url // .tool_input.query // ""' | head -c 100)
    DETAIL="요청: \`${URL}\`"
    ;;
  *)
    EMOJI="⚙️"
    DETAIL="도구: \`${TOOL_NAME}\`"
    ;;
esac

PAYLOAD=$(jq -n \
  --arg emoji "$EMOJI" \
  --arg tool "$TOOL_NAME" \
  --arg project "$PROJECT" \
  --arg session "$SESSION_ID" \
  --arg detail "$DETAIL" \
  '{
    attachments: [{
      color: "#FF6B35",
      blocks: [
        {
          type: "header",
          text: { type: "plain_text", text: ("🔐 Claude Code 권한 요청"), emoji: true }
        },
        {
          type: "section",
          fields: [
            { type: "mrkdwn", text: ("*도구*\n" + $emoji + " `" + $tool + "`") },
            { type: "mrkdwn", text: ("*프로젝트*\n" + $project) }
          ]
        },
        {
          type: "section",
          text: { type: "mrkdwn", text: $detail }
        },
        {
          type: "context",
          elements: [{ type: "mrkdwn", text: ("세션: `" + $session + "...` | 📱 Claude Code 앱에서 승인/거부") }]
        }
      ]
    }]
  }')

curl -s --max-time 5 \
  -X POST \
  -H 'Content-type: application/json' \
  --data "$PAYLOAD" \
  "$SLACK_WEBHOOK_URL" > /dev/null 2>&1 &

exit 0
