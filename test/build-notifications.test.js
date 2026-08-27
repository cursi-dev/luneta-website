import test from 'node:test';
import assert from 'node:assert/strict';
import { createSlackMessage, isTargetBuildEvent } from '../workers/build-notifications/src/index.js';

const event = {
    type: 'cf.workersBuilds.worker.build.succeeded',
    source: { type: 'workersBuilds.worker', workerName: 'luneta-website' },
    payload: {
        buildUuid: 'build-id',
        buildOutcome: 'success',
        buildTriggerMetadata: {
            branch: 'main', commitHash: '1234567890', commitMessage: 'Publish website'
        }
    }
};

test('accepts terminal build events for the website Worker', () => {
    assert.equal(isTargetBuildEvent(event), true);
    assert.equal(isTargetBuildEvent({ ...event, source: { ...event.source, workerName: 'another-worker' } }), false);
    assert.equal(isTargetBuildEvent({ ...event, type: 'cf.workersBuilds.worker.build.started' }), false);
});

test('formats successful website builds for Slack', () => {
    const message = createSlackMessage(event);
    assert.match(message.text, /succeeded/);
    assert.equal(message.blocks[1].fields[1].text, '*Branch*\nmain');
    assert.equal(message.blocks[1].fields[2].text, '*Commit*\n`1234567`');
    assert.equal(message.blocks[3].elements[0].url, 'https://helloluneta.app');
});

test('formats failed builds with Cloudflare build details', () => {
    const message = createSlackMessage({ ...event, type: 'cf.workersBuilds.worker.build.failed', payload: { ...event.payload, buildOutcome: 'failure' } });
    assert.match(message.text, /failed/);
    assert.match(message.blocks[3].elements[0].url, /dash\.cloudflare\.com/);
});

test('escapes Slack control characters from commit metadata', () => {
    const message = createSlackMessage({ ...event, payload: { ...event.payload, buildTriggerMetadata: { ...event.payload.buildTriggerMetadata, commitMessage: '<unsafe> & text' } } });
    assert.equal(message.blocks[2].text.text, '*Message*\n&lt;unsafe&gt; &amp; text');
});
