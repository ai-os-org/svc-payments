// Pure payment rules, unit-tested in the Dockerfile's test stage.
export function authorize({ amount_cents }) {
  if (!Number.isInteger(amount_cents) || amount_cents < 0) return { authorized: false, reason: 'invalid amount' };
  if (amount_cents > 1_000_000) return { authorized: false, reason: 'over limit' };
  return { authorized: true };
}
