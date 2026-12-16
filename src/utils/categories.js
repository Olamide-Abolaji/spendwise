export const CATEGORIES = [
  { id: 'food', label: 'Food & groceries', color: '#E8833A' },
  { id: 'transport', label: 'Transport', color: '#2F6FDE' },
  { id: 'airtime', label: 'Airtime & data', color: '#8A4FD8' },
  { id: 'housing', label: 'Rent & utilities', color: '#0F3D2E' },
  { id: 'education', label: 'Education', color: '#13A5A5' },
  { id: 'entertainment', label: 'Entertainment', color: '#D9468B' },
  { id: 'health', label: 'Health', color: '#D64545' },
  { id: 'shopping', label: 'Shopping', color: '#C9A227' },
  { id: 'family', label: 'Savings & family support', color: '#4C9A2A' },
  { id: 'other', label: 'Other', color: '#7C8A84' },
];

const FALLBACK = CATEGORIES[CATEGORIES.length - 1];
export const getCategory = (id) => CATEGORIES.find((c) => c.id === id) ?? FALLBACK;
