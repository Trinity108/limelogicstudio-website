// Clips 2 to 9 are for paying clients. They only come out through /google/c/<token>/, never straight from here.
// This is the second lock. The first is the random folder name that deploy.sh makes.
export const onRequest = () => new Response('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });
