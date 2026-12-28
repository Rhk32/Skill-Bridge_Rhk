// Security headers for every answer. The policy is the second wall behind careful code: even if somebody's text ever reached a page
// as HTML, the browser would refuse to run a script in it, to send data to another website or to show the page inside another one.
const line = rules => Object.entries(rules).map(([name, value]) => (name + ' ' + value).trim()).join('; ');
const PAGE = { 'default-src': "'self'", 'script-src': "'self' 'inline-speculation-rules'", 'style-src': "'self' 'unsafe-inline'", 'img-src': "'self' data: blob:", 'media-src': "'self' blob:", 'font-src': "'self'", 'connect-src': "'self'", 'worker-src': "'self'", 'frame-src': "'self'",
  'object-src': "'none'", 'base-uri': "'none'", 'form-action': "'self'", 'frame-ancestors': "'self'" };
const POLICIES = {
  // The SQL labs run a real SQLite in the page (WebAssembly). No text is ever run as JavaScript here.
  '/lab.html': line({ ...PAGE, 'script-src': "'self' 'inline-speculation-rules' 'wasm-unsafe-eval'" }),
  // The learner's own web page in the web labs: scripts may run, but in a sandbox with no origin, no cookies and no connections.
  '/lab-frame.html': line({ sandbox: 'allow-scripts allow-forms', 'default-src': "'none'", 'script-src': "'self' 'unsafe-inline' 'unsafe-eval'", 'style-src': "'unsafe-inline' https:", 'img-src': 'https: data: blob:', 'font-src': 'https: data:', 'media-src': 'https: data: blob:', 'base-uri': "'none'", 'frame-ancestors': "'self'" }),
  // The learner's own JavaScript in the code labs: a worker without a page, cookies or connections.
  '/lab-worker.js': line({ 'default-src': "'none'", 'script-src': "'self' 'unsafe-eval'" })
};
const EVERYWHERE = line(PAGE);

export function protect(request, response, pathname, env = process.env) {
  const set = (name, value) => response.setHeader(name, value);
  set('Content-Security-Policy', POLICIES[pathname] || EVERYWHERE);
  set('X-Content-Type-Options', 'nosniff'); set('X-Frame-Options', 'SAMEORIGIN'); set('Referrer-Policy', 'no-referrer');
  set('Cross-Origin-Opener-Policy', 'same-origin'); set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  if (env.RENDER === 'true' || env.NODE_ENV === 'production') set('Strict-Transport-Security', 'max-age=31536000');
}
// True when the browser says that another website sent this request. Our own pages never do.
export const foreign = request => ['cross-site', 'same-site'].includes(request.headers['sec-fetch-site']);
