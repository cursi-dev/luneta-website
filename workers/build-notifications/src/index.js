const targetWorker = 'luneta-website';
const productionUrl = 'https://helloluneta.app';

export default {
    async queue(batch, env) {
        for (const message of batch.messages) {
            const event = message.body;
            if (!isTargetBuildEvent(event)) {
                message.ack();
                continue;
            }

            try {
                const response = await fetch(env.SLACK_WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(createSlackMessage(event))
                });
                if (!response.ok) throw new Error(`Slack returned ${response.status}`);
                message.ack();
            } catch (error) {
                console.error(JSON.stringify({
                    event: 'slack_notification_failed',
                    buildUuid: event?.payload?.buildUuid ?? 'unknown',
                    reason: error instanceof Error ? error.message : 'Unknown error'
                }));
                message.retry();
            }
        }
    }
};

export function isTargetBuildEvent(event) {
    return event?.source?.type === 'workersBuilds.worker' &&
        event.source.workerName === targetWorker &&
        (event.type === 'cf.workersBuilds.worker.build.succeeded' ||
            event.type === 'cf.workersBuilds.worker.build.failed');
}

export function createSlackMessage(event) {
    const metadata = event.payload?.buildTriggerMetadata ?? {};
    const outcome = event.payload?.buildOutcome;
    const cancelled = outcome === 'cancelled' || outcome === 'canceled';
    const succeeded = event.type.endsWith('.succeeded');
    const icon = succeeded ? '✅' : cancelled ? '⚠️' : '❌';
    const status = succeeded ? 'succeeded' : cancelled ? 'was cancelled' : 'failed';
    const commit = typeof metadata.commitHash === 'string' ? metadata.commitHash.slice(0, 7) : 'unknown';
    const branch = metadata.branch || 'unknown';
    const commitMessage = metadata.commitMessage || 'No commit message';
    const detailsUrl = succeeded
        ? productionUrl
        : 'https://dash.cloudflare.com/?to=/:account/workers/services/view/luneta-website/production/builds';

    return {
        text: `${icon} Luneta website build ${status}`,
        blocks: [
            {
                type: 'header',
                text: { type: 'plain_text', text: `${icon} Website build ${status}`, emoji: true }
            },
            {
                type: 'section',
                fields: [
                    { type: 'mrkdwn', text: `*Worker*\n${targetWorker}` },
                    { type: 'mrkdwn', text: `*Branch*\n${escapeSlack(branch)}` },
                    { type: 'mrkdwn', text: `*Commit*\n\`${escapeSlack(commit)}\`` },
                    { type: 'mrkdwn', text: `*Outcome*\n${escapeSlack(outcome || status)}` }
                ]
            },
            { type: 'section', text: { type: 'mrkdwn', text: `*Message*\n${escapeSlack(commitMessage)}` } },
            {
                type: 'actions',
                elements: [{ type: 'button', text: { type: 'plain_text', text: succeeded ? 'Open website' : 'Open build details' }, url: detailsUrl }]
            }
        ]
    };
}

function escapeSlack(value) {
    return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
