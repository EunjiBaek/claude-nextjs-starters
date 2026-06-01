#!/bin/bash
# Claude Code → Slack 알림 공통 스크립트
# ~/.claude/hooks/slack-notify.sh

# ─── Slack Webhook URL 설정 ───────────────────────────────────────────────────
# 아래 YOUR_WEBHOOK_URL을 실제 Slack Webhook URL로 교체하세요
# 예: https://hooks.slack.com/services/T0000/B0000/XXXX
SLACK_WEBHOOK_URL="${CLAUDE_SLACK_WEBHOOK_URL:-YOUR_WEBHOOK_URL}"

# Webhook URL이 설정되지 않은 경우 종료
if [ "$SLACK_WEBHOOK_URL" = "YOUR_WEBHOOK_URL" ]; then
  exit 0
fi

# ─── stdin에서 Hook 이벤트 JSON 읽기 ─────────────────────────────────────────
INPUT=$(cat)

HOOK_EVENT=$(echo "$INPUT" | jq -r '.hook_event_name // "Unknown"')
SESSION_ID=$(echo "$INPUT" | jq -r '.session_id // ""' | cut -c1-8)
CWD=$(echo "$INPUT" | jq -r '.cwd // ""')
PROJECT=$(basename "$CWD")

# ─── 이벤트별 메시지 구성 ─────────────────────────────────────────────────────
case "$HOOK_EVENT" in
  "Notification")
    MESSAGE=$(echo "$INPUT" | jq -r '.message // "알림이 있습니다"')
    TITLE=$(echo "$INPUT" | jq -r '.title // "Claude Code 알림"')
    NOTIFICATION_TYPE=$(echo "$INPUT" | jq -r '.notification_type // ""')

    # 권한 요청인 경우 강조
    if echo "$NOTIFICATION_TYPE" | grep -qi "permission\|approval\|waiting"; then
      EMOJI="🔐"
      COLOR="#FF6B35"
      HEADER="Claude Code 권한 요청 대기 중"
    else
      EMOJI="🔔"
      COLOR="#4A90D9"
      HEADER="Claude Code 알림"
    fi

    PAYLOAD=$(jq -n \
      --arg header "$EMOJI $HEADER" \
      --arg project "$PROJECT" \
      --arg title "$TITLE" \
      --arg message "$MESSAGE" \
      --arg session "$SESSION_ID" \
      --arg color "$COLOR" \
      '{
        attachments: [{
          color: $color,
          blocks: [
            {
              type: "header",
              text: { type: "plain_text", text: $header, emoji: true }
            },
            {
              type: "section",
              fields: [
                { type: "mrkdwn", text: ("*프로젝트*\n" + $project) },
                { type: "mrkdwn", text: ("*세션 ID*\n`" + $session + "...`") }
              ]
            },
            {
              type: "section",
              text: { type: "mrkdwn", text: ("*" + $title + "*\n" + $message) }
            },
            {
              type: "context",
              elements: [{ type: "mrkdwn", text: "📱 Claude Code 앱에서 승인/거부하세요" }]
            }
          ]
        }]
      }')
    ;;

  "Stop")
    STOP_HOOK_ACTIVE=$(echo "$INPUT" | jq -r '.stop_hook_active // false')

    PAYLOAD=$(jq -n \
      --arg project "$PROJECT" \
      --arg session "$SESSION_ID" \
      '{
        attachments: [{
          color: "#36A64F",
          blocks: [
            {
              type: "header",
              text: { type: "plain_text", text: "✅ Claude Code 작업 완료", emoji: true }
            },
            {
              type: "section",
              fields: [
                { type: "mrkdwn", text: ("*프로젝트*\n" + $project) },
                { type: "mrkdwn", text: ("*세션 ID*\n`" + $session + "...`") }
              ]
            },
            {
              type: "context",
              elements: [{ type: "mrkdwn", text: "Claude Code가 현재 작업을 완료했습니다." }]
            }
          ]
        }]
      }')
    ;;

  *)
    # 그 외 이벤트는 무시
    exit 0
    ;;
esac

# ─── Slack으로 전송 (백그라운드, 타임아웃 5초) ────────────────────────────────
curl -s --max-time 5 \
  -X POST \
  -H 'Content-type: application/json' \
  --data "$PAYLOAD" \
  "$SLACK_WEBHOOK_URL" > /dev/null 2>&1 &

exit 0
