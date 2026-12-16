import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { makeSampleExpenses } from '../utils/sampleData.js';

const STORAGE_KEY = 'spendwise:expenses:v1';

const isValidRecord = (e) =>
  e &&
  typeof e.id === 'string' &&
  Number.isInteger(e.amount) &&
  e.amount > 0 &&
  typeof e.description === 'string' &&
  typeof e.category === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(e.date);

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(isValidRecord) : [];
  } catch {
    return []; // corrupted or unavailable storage should never crash the app
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'add':
      return [action.expense, ...state];
    case 'add_many':
      return [...action.expenses, ...state];
    case 'update':
      return state.map((e) => (e.id === action.expense.id ? { ...e, ...action.expense } : e));
    case 'delete':
      return state.filter((e) => e.id !== action.id);
    default:
      return state;
  }
}

const newId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const ExpenseContext = createContext(null);

export function ExpenseProvider({ children }) {
  const [raw, dispatch] = useReducer(reducer, null, load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [raw]);

  // Newest first by date, then by creation time.
  const expenses = useMemo(
    () => [...raw].sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt ?? 0) - (a.createdAt ?? 0)),
    [raw],
  );

  const addExpense = useCallback(
    (values) => dispatch({ type: 'add', expense: { ...values, id: newId(), createdAt: Date.now() } }),
    [],
  );
  const updateExpense = useCallback((expense) => dispatch({ type: 'update', expense }), []);
  const deleteExpense = useCallback((id) => dispatch({ type: 'delete', id }), []);
  const loadSample = useCallback(() => dispatch({ type: 'add_many', expenses: makeSampleExpenses() }), []);

  const value = useMemo(
    () => ({ expenses, addExpense, updateExpense, deleteExpense, loadSample }),
    [expenses, addExpense, updateExpense, deleteExpense, loadSample],
  );

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenses() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used inside <ExpenseProvider>');
  return ctx;
}
