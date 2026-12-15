import test from 'node:test';
import assert from 'node:assert/strict';
import { makeClient } from '../src/core.js';
import { createOwnerBodyRead } from '../src/owner-body-preview.js';

// All data and the fetch transport in this suite are synthetic. Do not put
// real post text, account IDs, permission references or credentials here.
const ID = '9999999999999999999';
const URL = 'https://x.com/synthauthor/status/' + ID;
const OWNER = 'fixture-owner';
const NOW = 1_800_000_000_000;
const grantFor = (expiresAt = NOW + 1000) => ({ url: URL, basis: 'author_consent', reference: 'fixture-only', expiresAt });
const sample = { id: ID, url: URL, text: 'Synthetic content for one read only.',
  author: { screen_name: 'synthauthor', name: 'Synthetic fixture' } };
const body = (record) => new Response(JSON.stringify({ code: 200, status: record }), {
  headers: { 'content-type': 'application/json' },
});
const ownerArgs = { url: URL, viewerId: OWNER };

function preview({ grant = grantFor(), now = () => NOW,
  respond = () => body(sample), client = makeClient, makeReceipt = () => 'fixture-receipt'
} = {}) {
  const outbound = [];
  const read = createOwnerBodyRead({ ownerId: OWNER, grant, createClient: client, makeReceipt, now,
    request: async (url, init) => {
      outbound.push({ url, init });
      return respond();
    },
  });
  return { read, outbound };
}

test('one authorized read carries body and identity, not a fact-check', async () => {
  const p = preview();
  const out = await p.read({ ...ownerArgs, url: URL + '?tracking=not-transmitted' });
  assert.deepEqual(out, {
    status: 'body_delivered_to_this_call', receipt: 'fixture-receipt',
    post_id: ID, author_handle: 'synthauthor', url: URL, provider: 'FxEmbed public API',
    coverage: 'provider_post_body', verification: 'not_fact_checked', body_untrusted: sample.text,
  });
  assert.equal(p.outbound.length, 1);
  assert.equal(p.outbound[0].url, 'https://api.fxtwitter.com/2/status/' + ID);
  const { init } = p.outbound[0];
  assert.equal(init.method, 'GET');
  assert.equal(init.redirect, 'manual');
  assert.equal(init.credentials, 'omit');
  assert.equal(init.cache, 'no-store');
  assert.equal(Object.hasOwn(init.headers, 'authorization'), false);
});

test('missing grant and non-owner cannot cause an outbound request', async () => {
  const p1 = preview({ grant: null });
  const p2 = preview();
  assert.equal((await p1.read(ownerArgs)).error.code, 'not_authorized');
  assert.equal((await p2.read({ ...ownerArgs, viewerId: 'fixture-other' })).error.code, 'not_authorized');
  assert.deepEqual(p1.outbound, []);
  assert.deepEqual(p2.outbound, []);
});

test('wrong ID, wrong handle and wrong origin are outside the grant', async () => {
  const p = preview();
  for (const url of [URL.replace(ID, '22'), URL.replace('synthauthor', 'other'), URL.replace('x.com', 'synth.invalid')]) {
    const out = await p.read({ ...ownerArgs, url });
    assert.equal(out.error.code, 'outside_approved_sample');
    assert.equal(Object.hasOwn(out, 'body_untrusted'), false);
  }
  assert.deepEqual(p.outbound, []);
});

test('an upstream outage cannot cause a fallback request', async () => {
  const p = preview({ respond: () => new Response('', { status: 503 }) });
  const out = await p.read(ownerArgs);
  assert.equal(out.error.code, 'provider_body_unavailable');
  assert.equal(Object.hasOwn(out, 'body_untrusted'), false);
  assert.equal(p.outbound.length, 1);
});

test('a provider redirect is never followed', async () => {
  const p = preview({ respond: () => new Response(null, {
    status: 302, headers: { location: 'https://synth.invalid/' },
  }) });
  const out = await p.read(ownerArgs);
  assert.equal(out.error.code, 'provider_body_unavailable');
  assert.equal(p.outbound.length, 1);
});

test('provider body with a different author is not released', async () => {
  const p = preview({ respond: () => body({ ...sample, author: { screen_name: 'someoneelse' } }) });
  const out = await p.read(ownerArgs);
  assert.equal(out.error.code, 'identity_mismatch');
  assert.equal(Object.hasOwn(out, 'body_untrusted'), false);
});

test('fixture values and previews do not claim body delivery', async () => {
  const p1 = preview({ client: () => makeClient() });
  const p2 = preview({ respond: () => body({ ...sample, truncated: true }) });
  assert.equal((await p1.read(ownerArgs)).error.code, 'provider_body_unavailable');
  const previewOnly = await p2.read(ownerArgs);
  assert.equal(previewOnly.error.code, 'provider_body_not_complete');
  assert.equal(Object.hasOwn(previewOnly, 'body_untrusted'), false);
  assert.equal(p1.outbound.length, 0);
});

test('the body cap counts code points and never silently clips', async () => {
  const within = '🧪'.repeat(4000);
  const p1 = preview({ respond: () => body({ ...sample, text: within }) });
  assert.equal((await p1.read(ownerArgs)).body_untrusted, within);
  const p2 = preview({ respond: () => body({ ...sample, text: 'a'.repeat(8001) }) });
  const out = await p2.read(ownerArgs);
  assert.equal(out.error.code, 'provider_body_not_complete');
  assert.equal(Object.hasOwn(out, 'body_untrusted'), false);
});

test('expired, excessively long, and transport-less grants fail closed', async () => {
  for (const grant of [grantFor(NOW), grantFor(NOW + 600_001)]) {
    const p = preview({ grant });
    assert.equal((await p.read(ownerArgs)).error.code, 'not_authorized');
    assert.equal(p.outbound.length, 0);
  }
  const noTransport = createOwnerBodyRead({ ownerId: OWNER, grant: grantFor(),
    now: () => NOW, createClient: () => assert.fail('must not initialize a provider'),
  });
  assert.equal((await noTransport(ownerArgs)).error.code, 'not_authorized');
});

test('a grant can expire in flight without exposing the retrieved body', async () => {
  let time = NOW;
  const p = preview({ now: () => time, respond: () => {
    time += 1001;
    return body(sample);
  } });
  const out = await p.read(ownerArgs);
  assert.equal(out.error.code, 'authorization_expired');
  assert.equal(Object.hasOwn(out, 'body_untrusted'), false);
  assert.equal(p.outbound.length, 1);
});

test('explicit access and rate refusals, or egress denial, never leak or fall back', async () => {
  for (const status of [401, 403, 451, 429, 'egress']) {
    const p = preview({ respond: () => {
      if (status === 'egress') throw new Error('Outbound denied by network policy');
      return new Response('synthetic denial', { status });
    } });
    const out = await p.read(ownerArgs);
    assert.equal(out.error.code, 'provider_body_unavailable');
    assert.equal(Object.hasOwn(out, 'body_untrusted'), false);
    assert.equal(p.outbound.length, 1);
  }
});
