// Shared by every public AI route. All reservations are synchronous: no await
// can interleave the checks and counters within this single Node.js process.
const DAY = 86400000;
export function createAiLimits(env = process.env, now = Date.now) {
  function setting(name, fallback, minimum = 1) {
    const raw = env[name] ?? String(fallback);
    if (!/^\d+$/.test(raw) || !Number.isSafeInteger(Number(raw)) || Number(raw) < minimum) {
      throw new Error(`${name} must be an integer of at least ${minimum}.`);
    }
    return Number(raw);
  }
  // A Gemini backup key adds a second free limit, so the defaults allow more before we stop calls ourselves.
  const backup = Boolean(env.GEMINI_API_KEY?.trim());
  const budget = setting('AI_REQUEST_BUDGET', 100 * (backup ? 4 : 1), 0);
  const maxRequests = setting('AI_RATE_LIMIT_MAX_REQUESTS', 10 * (backup ? 2 : 1));
  const windowMs = setting('AI_RATE_LIMIT_WINDOW_MS', 60000);
  const maxConcurrent = setting('AI_MAX_CONCURRENT_REQUESTS', 2 * (backup ? 2 : 1));
  let active = 0;
  let recent = [];
  let today = []; // The free plans renew every day, so this budget does too. It used to last until a restart.

  function reject(statusCode, message, retryAfter) {
    throw Object.assign(new Error(message), { statusCode, demoLimit: true, retryAfter });
  }
  return {
    reserve() {
      const time = now();
      recent = recent.filter(start => time - start < windowMs);
      today = today.filter(start => time - start < DAY);
      if (today.length >= budget) reject(503, 'The public demo AI request budget has been reached. Lessons, assessments and saved exercises remain available.', today.length ? Math.ceil((today[0] + DAY - time) / 1000) : undefined);
      if (recent.length >= maxRequests) reject(429, 'Too many AI requests for this demo. Please wait and try again.', Math.max(1, Math.ceil((recent[0] + windowMs - time) / 1000)));
      if (active >= maxConcurrent) reject(429, 'AI is handling other requests. Please try again shortly.', 1);
      today.push(time);
      active++;
      recent.push(time);
      let released = false;
      return () => { if (!released) { active--; released = true; } };
    }
  };
}
