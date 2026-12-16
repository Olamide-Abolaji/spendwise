import { parseNairaToKobo } from './currency.js';
import { isValidISODate, todayISO } from './dates.js';
import { CATEGORIES } from './categories.js';

export const MAX_KOBO = 1_000_000_000 * 100; // ₦1 billion
export const MAX_DESCRIPTION = 80;

/** Returns { errors, values }. `values` has amount in kobo and a trimmed description. */
export function validateExpense(input) {
  const errors = {};
  const amount = parseNairaToKobo(input.amount);
  const description = (input.description ?? '').trim();

  if (!String(input.amount ?? '').trim()) errors.amount = 'Enter the amount you spent.';
  else if (Number.isNaN(amount)) errors.amount = 'Use numbers only, for example 2,500 or 2500.50.';
  else if (amount <= 0) errors.amount = 'Amount must be more than ₦0.';
  else if (amount > MAX_KOBO) errors.amount = 'That amount is too large. Check for extra zeros.';

  if (!description) errors.description = 'Add a short description, like "Bolt to Yaba".';
  else if (description.length > MAX_DESCRIPTION) errors.description = `Keep it under ${MAX_DESCRIPTION} characters.`;

  if (!CATEGORIES.some((c) => c.id === input.category)) errors.category = 'Choose a category.';

  if (!input.date || !isValidISODate(input.date)) errors.date = 'Pick a valid date.';
  else if (input.date > todayISO()) errors.date = 'Date can’t be in the future.';

  return { errors, values: { amount, description, category: input.category, date: input.date } };
}
