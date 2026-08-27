# Luneta website build notifications

Consumes Cloudflare Workers Builds events for `luneta-website` and sends terminal build results to the private Slack incoming webhook stored in `SLACK_WEBHOOK_URL`.

## Infrastructure

- Consumer Worker: `luneta-website-build-notifications`
- Event Queue: `luneta-website-build-events`
- Dead-letter Queue: `luneta-website-build-events-dlq`
- Event source: Workers Builds for `luneta-website`
- Events: succeeded, failed, and cancelled builds

## Commands

Run from the repository root:

```bash
npx wrangler deploy --config workers/build-notifications/wrangler.jsonc
npx wrangler secret put SLACK_WEBHOOK_URL --config workers/build-notifications/wrangler.jsonc
npx wrangler queues subscription create luneta-website-build-events \
  --source workersBuilds.worker \
  --events build.succeeded,build.failed \
  --worker-name luneta-website \
  --name luneta-website-terminal-builds
```

Never store the Slack webhook URL in source code, configuration files, shell history, issues, or pull requests.
