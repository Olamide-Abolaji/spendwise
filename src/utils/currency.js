// Amounts are stored as integer kobo (1 naira = 100 kobo) to avoid float errors.
const full = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });
const compact = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  notation: 'compact',
  maximumFractionDigits: 1,
});

export const formatNaira = (kobo) => full.format(kobo / 100);
export const formatNairaCompact = (kobo) => compact.format(kobo / 100);

/** Parses user input like "12,500.50" or "₦3000" into kobo. Returns NaN when invalid. */
export function parseNairaToKobo(input) {
  const clean = String(input ?? '').replace(/[₦,\s]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return NaN;
  return Math.round(parseFloat(clean) * 100);
}

export function koboToInput(kobo) {
  const naira = kobo / 100;
  return Number.isInteger(naira) ? String(naira) : naira.toFixed(2);
}
