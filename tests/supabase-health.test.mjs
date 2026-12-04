/* global Response */
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSupabase } from '../scripts/check-supabase.mjs';

const env = { SUPABASE_URL: 'https://example.supabase.co', SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test' };

test('health check calls only the existing public read RPC once without authorization privileges', async () => {
  let calls = 0;
  const result = await checkSupabase(env, async (url, options) => {
    calls++;
    assert.equal(url.pathname, '/rest/v1/rpc/get_public_menu_bootstrap');
    assert.equal(options.method, 'POST');
    assert.deepEqual(JSON.parse(options.body), { p_slug: 'bahloul-grill' });
    assert.equal(options.headers.apikey, env.SUPABASE_PUBLISHABLE_KEY);
    assert.equal(options.headers.Authorization, undefined);
    assert.equal(options.redirect, 'error');
    return Response.json({ items: [{ id: 'existing-item' }] });
  });
  assert.equal(calls, 1);
  assert.equal(result.status, 200);
});

test('health check fails on HTTP errors or empty reads and never retries', async () => {
  let calls = 0;
  await assert.rejects(checkSupabase(env, async () => {
    calls++;
    return new Response('', { status: 503 });
  }), /HTTP 503/);
  assert.equal(calls, 1);
  await assert.rejects(checkSupabase(env, async () => Response.json({ items: [] })), /one visible menu item/);
});

test('health check rejects privileged keys before making any request', async () => {
  await assert.rejects(checkSupabase({ ...env, SUPABASE_PUBLISHABLE_KEY: 'sb_secret_test' }, () => {
    assert.fail('No request should be made');
  }), /publishable key/);
});
