// GET /api/linkedin/start?lang=en|tr: sends the visitor to LinkedIn's consent page.
import {callbackUrl, configured, cookie, redirect} from '../../_lib/linkedin.js';

export function onRequestGet({request, env}) {
  if (!configured(env)) return new Response('Not found', {status: 404});
  const lang = new URL(request.url).searchParams.get('lang') === 'tr' ? 'tr' : 'en';
  const state = `${crypto.randomUUID()}.${lang}`;
  const url = new URL('https://www.linkedin.com/oauth/v2/authorization');
  url.search = new URLSearchParams({
    response_type: 'code',
    client_id: env.LINKEDIN_CLIENT_ID,
    redirect_uri: callbackUrl(request),
    state,
    scope: 'openid profile email',
  });
  return redirect(url.href, [cookie('li_state', state, 600)]);
}
