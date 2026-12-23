// "Fill in with LinkedIn" on the demo form (Sign In with LinkedIn using OpenID Connect). LinkedIn gives us the visitor's
// name and e-mail address, we hand them to the form once, and nothing is stored on our side. The access token is used for
// one call and dropped.
//
// Environment variables (Cloudflare Pages → Settings → Variables and Secrets): LINKEDIN_CLIENT_ID, LINKEDIN_CLIENT_SECRET
// (secret). Without them the button stays hidden. The LinkedIn app must list <site>/api/linkedin/callback as a redirect URL.

export const configured = (env) => Boolean(env.LINKEDIN_CLIENT_ID && env.LINKEDIN_CLIENT_SECRET);
export const callbackUrl = (request) => `${new URL(request.url).origin}/api/linkedin/callback`;
export const formUrl = (lang, result) => `${lang === 'tr' ? '/tr' : ''}/contact?linkedin=${result}#demo`;

export function readCookie(request, name) {
  const hit = (request.headers.get('Cookie') || '').split(/;\s*/).find((c) => c.startsWith(`${name}=`));
  return hit ? hit.slice(name.length + 1) : '';
}
export const cookie = (name, value, maxAge) => `${name}=${value}; Path=/api/linkedin; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

export function redirect(location, cookies = []) {
  const headers = new Headers({Location: location, 'Cache-Control': 'no-store'});
  cookies.forEach((c) => headers.append('Set-Cookie', c));
  return new Response(null, {status: 302, headers});
}

const bytes = (s) => new TextEncoder().encode(s);
export const encode = (o) => btoa(String.fromCharCode(...bytes(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export function decode(s) {
  try {
    const raw = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, (c) => c.charCodeAt(0))));
  } catch {
    return null;
  }
}
