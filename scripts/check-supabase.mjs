/* global URL, AbortSignal */
import { pathToFileURL } from 'node:url';
import process from 'node:process';

export async function checkSupabase(env = process.env, request = globalThis.fetch) {
  const base = new URL(env.SUPABASE_URL);
  if (base.protocol !== 'https:' || !base.hostname.endsWith('.supabase.co')) {
    throw new Error('Expected a hosted Supabase HTTPS URL.');
  }
  const key = env.SUPABASE_PUBLISHABLE_KEY;
  if (!key || !key.startsWith('sb_publishable_')) {
    throw new Error('A publishable key is required; privileged keys are not accepted.');
  }
  // This existing STABLE RPC is the public read interface. Direct table reads
  // are intentionally revoked; do not weaken table permissions for a probe.
  const url = new URL('/rest/v1/rpc/get_public_menu_bootstrap', base);
  const started = Date.now();
  const response = await request(url, {
    method: 'POST',
    headers: { apikey: key, Accept: 'application/json', 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' },
    body: JSON.stringify({ p_slug: 'bahloul-grill' }),
    signal: AbortSignal.timeout(20_000),
    redirect: 'error',
  });
  if (!response.ok) throw new Error(`Supabase read failed (HTTP ${response.status}).`);
  const data = await response.json();
  if (!Array.isArray(data?.items) || !data.items.some(item => typeof item?.id === 'string')) {
    throw new Error('Expected one visible menu item; check menu availability and public read access.');
  }
  return { status: response.status, durationMs: Date.now() - started };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const result = await checkSupabase();
    process.stdout.write(`Supabase OK: HTTP ${result.status}, menu read verified, ${result.durationMs} ms. Read only; no retries.\n`);
  } catch (error) {
    process.stderr.write(`Supabase health check failed: ${error.message}\n`);
    process.exitCode = 1;
  }
}
