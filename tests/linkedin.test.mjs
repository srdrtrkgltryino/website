// node --test tests/  — LinkedIn is replaced with a fake, so no network and no credentials.
import assert from 'node:assert/strict';
import test from 'node:test';
import {onRequestGet as start} from '../functions/api/linkedin/start.js';
import {onRequestGet as callback} from '../functions/api/linkedin/callback.js';
import {onRequestGet as profile} from '../functions/api/linkedin/profile.js';

const env = {LINKEDIN_CLIENT_ID: 'id', LINKEDIN_CLIENT_SECRET: 'test-secret'};
const site = 'https://www.tryino.com';
const req = (path, cookie = '') => new Request(site + path, {headers: cookie ? {Cookie: cookie} : {}});
const value = (res, name) => res.headers.getSetCookie().find((c) => c.startsWith(`${name}=`))?.split(';')[0].slice(name.length + 1);

test('hidden until configured', async () => {
  assert.equal(start({request: req('/api/linkedin/start'), env: {}}).status, 404);
  assert.deepEqual(await profile({request: req('/api/linkedin/profile'), env: {}}).json(), {enabled: false});
});

test('name with Turkish letters reaches the form once, and never through the URL', async () => {
  const s = start({request: req('/api/linkedin/start?lang=tr'), env});
  const to = new URL(s.headers.get('Location'));
  assert.equal(to.searchParams.get('scope'), 'openid profile email');
  assert.equal(to.searchParams.get('redirect_uri'), `${site}/api/linkedin/callback`);
  const state = value(s, 'li_state');
  assert.equal(to.searchParams.get('state'), state);
  globalThis.fetch = async (url, init) =>
    String(url).includes('accessToken')
      ? (assert.equal(init.body.get('client_secret'), 'test-secret'), Response.json({access_token: 't'}))
      : Response.json({name: 'Işıl Çağrı Öztürk', email: 'isil@example.com', picture: 'x'});
  const c = await callback({request: req(`/api/linkedin/callback?code=a&state=${state}`, `li_state=${state}`), env});
  assert.equal(c.headers.get('Location'), '/tr/contact?linkedin=ok#demo');
  const p = profile({request: req('/api/linkedin/profile', `a=b; li_profile=${value(c, 'li_profile')}`), env});
  assert.equal(value(p, 'li_profile'), '');
  assert.deepEqual(await p.json(), {enabled: true, profile: {name: 'Işıl Çağrı Öztürk', email: 'isil@example.com'}});
});

test('wrong or missing state never reaches LinkedIn', async () => {
  globalThis.fetch = async () => assert.fail('no call expected');
  for (const cookie of ['', 'li_state=other.en'])
    assert.equal((await callback({request: req('/api/linkedin/callback?code=a&state=x.en', cookie), env})).headers.get('Location'), '/contact?linkedin=error#demo');
});

test('cancel and failures return to the form', async () => {
  const cancel = await callback({request: req('/api/linkedin/callback?error=user_cancelled_authorize&state=x.en', 'li_state=x.en'), env});
  assert.equal(cancel.headers.get('Location'), '/contact?linkedin=cancelled#demo');
  globalThis.fetch = async () => new Response('', {status: 400});
  const bad = await callback({request: req('/api/linkedin/callback?code=a&state=x.en', 'li_state=x.en'), env});
  assert.equal(bad.headers.get('Location'), '/contact?linkedin=error#demo');
});

test('a broken profile cookie is ignored', async () => {
  assert.deepEqual(await profile({request: req('/api/linkedin/profile', 'li_profile=%%%'), env}).json(), {enabled: true});
});
