// The money side of a partner course. It runs only on the server; learners never see these sums.
//   the learner pays the partner   price x (1 - discount)
//   the partner pays SkillBridge   7% of what the learner paid
//   the partner keeps              the rest
// The learner pays nothing to SkillBridge. All sums are kept in whole poisha, so no part of a taka is lost by rounding.
export const SHARE_PERCENT = 7;
// The dearest month of the AI tutor for one learner in our plan (30 questions), in BDT. An estimate, not a bill.
export const AI_MONTH_BDT = 9;

export function share({ price, discount, students = 1 }) {
  if (!Number.isSafeInteger(price) || price < 1 || price > 1000000 || !Number.isSafeInteger(discount) || discount < 0 || discount > 90 || !Number.isSafeInteger(students) || students < 1 || students > 100000) throw Object.assign(new Error('bad_numbers'), { code: 'bad_numbers', statusCode: 400 });
  const paid = price * (100 - discount), ours = Math.round(paid * SHARE_PERCENT / 100), taka = poisha => poisha * students / 100;
  return { price, discount, students, percent: SHARE_PERCENT, saved: taka(price * discount), paid: taka(paid), ours: taka(ours), partner: taka(paid - ours), aiLearners: Math.floor(ours * students / 100 / AI_MONTH_BDT) };
}

export const total = rows => rows.reduce((sum, r) => { for (const k of ['students', 'saved', 'paid', 'ours', 'partner']) sum[k] = Math.round((sum[k] + r[k]) * 100) / 100; return sum; }, { students: 0, saved: 0, paid: 0, ours: 0, partner: 0 });
