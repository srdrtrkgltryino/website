// GET /api/linkedin/profile: tells the form whether the button can be shown and, right after a sign-in, hands over the
// name and e-mail once (the cookie is deleted with the answer).
import {configured, cookie, decode, readCookie} from '../../_lib/linkedin.js';

export function onRequestGet({request, env}) {
  const headers = new Headers({'Content-Type': 'application/json', 'Cache-Control': 'no-store'});
  if (!configured(env)) return new Response(JSON.stringify({enabled: false}), {headers});
  const raw = readCookie(request, 'li_profile');
  const p = raw && decode(raw);
  if (raw) headers.append('Set-Cookie', cookie('li_profile', '', 0));
  return new Response(JSON.stringify({enabled: true, ...(p ? {profile: {name: String(p.name || ''), email: String(p.email || '')}} : {})}), {headers});
}
