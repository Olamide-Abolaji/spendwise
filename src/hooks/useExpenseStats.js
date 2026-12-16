import { useMemo } from 'react';
import { currentMonthKey, lastNMonths, monthKey, shiftMonth, shortMonth } from '../utils/dates.js';
import { getCategory } from '../utils/categories.js';

export const PERIODS = [
  { id: 'month', label: 'This month' },
  { id: '3m', label: 'Last 3 months' },
  { id: 'all', label: 'All time' },
];

export function filterByPeriod(expenses, period) {
  if (period === 'all') return expenses;
  const keys = period === 'month' ? [currentMonthKey()] : lastNMonths(3);
  return expenses.filter((e) => keys.includes(monthKey(e.date)));
}

/** Totals per category, largest first, with each category's share of the whole. */
export function categoryTotals(expenses) {
  const map = new Map();
  let total = 0;
  for (const e of expenses) {
    total += e.amount;
    const row = map.get(e.category) ?? { value: 0, count: 0 };
    row.value += e.amount;
    row.count += 1;
    map.set(e.category, row);
  }
  const rows = [...map.entries()]
    .map(([id, r]) => ({ id, ...getCategory(id), ...r, share: total ? r.value / total : 0 }))
    .sort((a, b) => b.value - a.value);
  return { rows, total };
}

export function useExpenseStats(expenses) {
  return useMemo(() => {
    const now = currentMonthKey();
    const prev = shiftMonth(now, -1);
    const byMonth = {};
    let total = 0;
    let monthCount = 0;

    for (const e of expenses) {
      total += e.amount;
      const k = monthKey(e.date);
      byMonth[k] = (byMonth[k] ?? 0) + e.amount;
      if (k === now) monthCount += 1;
    }

    const monthTotal = byMonth[now] ?? 0;
    const prevMonthTotal = byMonth[prev] ?? 0;
    const monthExpenses = expenses.filter((e) => monthKey(e.date) === now);
    const monthCats = categoryTotals(monthExpenses);

    return {
      total,
      count: expenses.length,
      monthTotal,
      monthCount,
      prevMonthTotal,
      // null when last month has no data, so the UI doesn't show a meaningless percentage
      monthChange: prevMonthTotal ? (monthTotal - prevMonthTotal) / prevMonthTotal : null,
      monthCats,
      topCategory: monthCats.rows[0] ?? null,
      series: lastNMonths(6).map((k) => ({ key: k, label: shortMonth(k), value: byMonth[k] ?? 0 })),
    };
  }, [expenses]);
}
