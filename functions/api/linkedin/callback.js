// GET /api/linkedin/callback: LinkedIn returns here. The state must match the cookie set by /start, then the code is
// exchanged on the server and the name and e-mail go to the form through a two-minute HttpOnly cookie (never the URL).
import {callbackUrl, configured, cookie, encode, formUrl, readCookie, redirect} from '../../_lib/linkedin.js';

export async function onRequestGet({request, env}) {
  if (!configured(env)) return new Response('Not found', {status: 404});
  const q = new URL(request.url).searchParams;
  const saved = readCookie(request, 'li_state');
  const lang = saved.endsWith('.tr') ? 'tr' : 'en';
  const clear = cookie('li_state', '', 0);
  if (!saved || q.get('state') !== saved) return redirect(formUrl(lang, 'error'), [clear]);
  if (!q.get('code')) return redirect(formUrl(lang, /cancelled/.test(q.get('error') || '') ? 'cancelled' : 'error'), [clear]);

  try {
    const token = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
      method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: q.get('code'),
        redirect_uri: callbackUrl(request),
        client_id: env.LINKEDIN_CLIENT_ID,
        client_secret: env.LINKEDIN_CLIENT_SECRET,
      }),
    });
    if (!token.ok) throw new Error(`token ${token.status}`);
    const me = await fetch('https://api.linkedin.com/v2/userinfo', {headers: {Authorization: `Bearer ${(await token.json()).access_token}`}});
    if (!me.ok) throw new Error(`userinfo ${me.status}`);
    const {name, email} = await me.json(); // email is optional in LinkedIn's answer
    const profile = encode({name: String(name || '').slice(0, 120), email: String(email || '').slice(0, 200)});
    return redirect(formUrl(lang, 'ok'), [clear, cookie('li_profile', profile, 120)]);
  } catch (err) {
    console.error('linkedin failed:', err.message);
    return redirect(formUrl(lang, 'error'), [clear]);
  }
}
