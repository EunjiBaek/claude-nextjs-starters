#!/bin/bash
# Slack Webhook 연결 테스트 스크립트
# 사용법: CLAUDE_SLACK_WEBHOOK_URL="https://hooks.slack.com/..." ~/.claude/hooks/test-slack.sh

SLACK_WEBHOOK_URL="${CLAUDE_SLACK_WEBHOOK_URL:-$1}"

if [ -z "$SLACK_WEBHOOK_URL" ] || [ "$SLACK_WEBHOOK_URL" = "YOUR_WEBHOOK_URL" ]; then
  echo "❌ 사용법: CLAUDE_SLACK_WEBHOOK_URL='https://hooks.slack.com/services/...' ~/.claude/hooks/test-slack.sh"
  exit 1
fi

echo "📤 Slack 연결 테스트 중..."

RESULT=$(curl -s --max-time 10 \
  -X POST \
  -H 'Content-type: application/json' \
  --data '{
    "attachments": [{
      "color": "#36A64F",
      "blocks": [
        {
          "type": "header",
          "text": { "type": "plain_text", "text": "✅ Claude Code 슬랙 연동 성공!", "emoji": true }
        },
        {
          "type": "section",
          "text": { "type": "mrkdwn", "text": "🎉 *Claude Code Hook이 정상적으로 Slack과 연결되었습니다.*\n\n이제 다음 알림을 받을 수 있습니다:\n• 🔐 권한 요청 (Bash, Write, Edit 등)\n• ✅ 작업 완료" }
        }
      ]
    }]
  }' \
  "$SLACK_WEBHOOK_URL")

if [ "$RESULT" = "ok" ]; then
  echo "✅ 연결 성공! Slack을 확인하세요."
else
  echo "❌ 연결 실패: $RESULT"
  exit 1
fi
