import { BASIC_AUTH_USER, BASIC_AUTH_PASS } from '$env/static/private';

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
  if (!BASIC_AUTH_USER || !BASIC_AUTH_PASS) {
    return resolve(event);
  }

  const auth = event.request.headers.get('authorization');

  if (auth) {
    const [scheme, encoded] = auth.split(' ');
    if (scheme === 'Basic' && encoded) {
      const decoded = atob(encoded);
      const [user, pass] = decoded.split(':');
      if (user === BASIC_AUTH_USER && pass === BASIC_AUTH_PASS) {
        return resolve(event);
      }
    }
  }

  return new Response('Unauthorized', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="RAG Prototype"' }
  });
}
