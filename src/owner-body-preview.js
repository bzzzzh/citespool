/**
 * Narrow owner-only experiment, not a production reader. The caller must obtain
 * viewerId from the hosting platform and grant from server-side authorization,
 * never from a chat argument or an "I have permission" flag in a request.
 * This module owns no persistent state and never logs post text.
 */
const SUPPORTED_BASIS = new Set(['author_consent', 'publisher_license']);
const FX = 'https://api.fxtwitter.com/2/status/';
const STATUS_URL = /^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/([a-zA-Z0-9_]{1,15})\/status\/([0-9]{2,20})\/?(?:\?[^#\r\n]*)?(?:#[^\r\n]*)?$/;
const MAX_TEXT_POINTS = 8000;
const MAX_GRANT_MS = 10 * 60 * 1000;
const isString = (x, max) => typeof x === 'string' && x.length <= max && x.trim().length > 0;
function parse(value) {
  if (!isString(value, 2048)) return null;
  const m = STATUS_URL.exec(value.trim());
  return m ? { handle: m[1].toLowerCase(), id: m[2] } : null;
}
const fail = (code) => ({ status: 'not_delivered', error: { code } });

export function createOwnerBodyRead({ ownerId, grant, createClient,
  request, now = Date.now, makeReceipt = () => globalThis.crypto.randomUUID()
} = {}) {
  const target = parse(grant?.url);
  const expiresAt = grant?.expiresAt;
  const enabled = isString(ownerId, 256) && target !== null &&
    SUPPORTED_BASIS.has(grant?.basis) && isString(grant?.reference, 500) &&
    typeof createClient === 'function' && typeof request === 'function' &&
    Number.isSafeInteger(expiresAt) && typeof now === 'function' &&
    typeof makeReceipt === 'function';
  const grantCurrent = () => { const t = now(); return Number.isSafeInteger(t) && expiresAt > t && expiresAt - t <= MAX_GRANT_MS; };

  return async function readForOwner({ viewerId, url } = {}) {
    if (!enabled || viewerId !== ownerId || !grantCurrent()) return fail('not_authorized');
    const supplied = parse(url);
    if (!supplied || supplied.id !== target.id || supplied.handle !== target.handle) {
      return fail('outside_approved_sample');
    }
    // For this experiment make exactly one request to the documented public
    // FxEmbed URL. Never follow redirects or call another source on failure.
    const endpoint = FX + target.id;
    const canonical = 'https://x.com/' + target.handle + '/status/' + target.id;
    let requested = false;
    const transport = (outbound, options) => {
      if (requested || outbound !== endpoint || options?.method !== 'GET') {
        throw new Error('Outbound blocked by policy for the one-post preview.');
      }
      requested = true;
      return request(endpoint, {
        method: 'GET', redirect: 'manual', credentials: 'omit', cache: 'no-store',
        signal: options.signal,
        headers: { accept: 'application/json', 'user-agent': 'CiteSpool/0.1.0 (private post evidence preview)' },
      });
    };
    try {
      const r = await createClient({ online: true, fetch: transport }).read(canonical);
      if (!requested || r?.mode !== 'online' || r?.retrieval !== 'read' ||
          r?.provider !== 'FxEmbed public API') return fail('provider_body_unavailable');
      const source = parse(r.post?.url);
      if (r.identity !== 'matched' || r.requested_id !== target.id ||
          r.post?.id !== target.id || r.post?.author?.handle?.toLowerCase?.() !== target.handle ||
          source?.id !== target.id || source?.handle !== target.handle) {
        return fail('identity_mismatch');
      }
      if (r.completeness_basis !== 'post_body' || r.completeness !== 'full' ||
          !isString(r.post.text, 2 * MAX_TEXT_POINTS) ||
          [...r.post.text].length > MAX_TEXT_POINTS) return fail('provider_body_not_complete');
      if (!grantCurrent()) return fail('authorization_expired');
      const receipt = makeReceipt();
      if (!isString(receipt, 128)) return fail('receipt_unavailable');
      return {
        status: 'body_delivered_to_this_call',
        receipt, post_id: target.id, author_handle: target.handle,
        url: canonical, provider: 'FxEmbed public API', coverage: 'provider_post_body',
        verification: 'not_fact_checked',
        body_untrusted: r.post.text
      };
    } catch {
      return fail('provider_body_unavailable');
    }
  };
}
