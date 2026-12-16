// Dates are stored as "YYYY-MM-DD" strings, which sidesteps timezone bugs.
const pad = (n) => String(n).padStart(2, '0');

export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayISO = () => toISO(new Date());
export const monthKey = (iso) => iso.slice(0, 7);
export const currentMonthKey = () => monthKey(todayISO());

const parts = (key) => key.split('-').map(Number);

export function formatDate(iso) {
  const [y, m, d] = parts(iso);
  return new Date(y, m - 1, d).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatMonth(key) {
  const [y, m] = parts(key);
  return new Date(y, m - 1, 1).toLocaleDateString('en-NG', { month: 'long', year: 'numeric' });
}

export function shortMonth(key) {
  const [y, m] = parts(key);
  return new Date(y, m - 1, 1).toLocaleDateString('en-NG', { month: 'short' });
}

export function shiftMonth(key, delta) {
  const [y, m] = parts(key);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

/** The last n month keys, oldest first, ending with the current month. */
export function lastNMonths(n) {
  const now = currentMonthKey();
  return Array.from({ length: n }, (_, i) => shiftMonth(now, i - (n - 1)));
}

export function isValidISODate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const [y, m, d] = parts(iso);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}
