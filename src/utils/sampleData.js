import { toISO } from './dates.js';

// [description, category, naira, daysAgo]
const SAMPLES = [
  ['Rent, monthly instalment', 'housing', 60000, 2],
  ['Bolt to Yaba', 'transport', 3200, 1],
  ['Shoprite groceries', 'food', 18500, 3],
  ['MTN data bundle', 'airtime', 5000, 4],
  ['Jollof and chicken, Mr Biggs', 'food', 4500, 5],
  ['Danfo fare to Ikeja', 'transport', 800, 6],
  ['Electricity token', 'housing', 12000, 8],
  ['Udemy course', 'education', 9500, 10],
  ['Cinema tickets', 'entertainment', 6000, 12],
  ['Pharmacy', 'health', 3800, 14],
  ['Ankara fabric', 'shopping', 22000, 16],
  ['Sent to Mum', 'family', 25000, 18],
  ['Fuel', 'transport', 15000, 21],
  ['Market runs', 'food', 14200, 26],
  ['Airtime top-up', 'airtime', 2000, 29],
  ['Rent, monthly instalment', 'housing', 60000, 33],
  ['Uber to airport', 'transport', 11500, 37],
  ['Textbooks', 'education', 14000, 41],
  ['Groceries', 'food', 21000, 45],
  ['Dinner with friends', 'entertainment', 9500, 50],
  ['Sent to family', 'family', 20000, 58],
  ['Data subscription', 'airtime', 5000, 64],
  ['Clinic visit', 'health', 7500, 70],
  ['Rent, monthly instalment', 'housing', 60000, 78],
  ['Groceries', 'food', 19800, 86],
  ['Sneakers', 'shopping', 28000, 95],
];

export function makeSampleExpenses() {
  const now = new Date();
  return SAMPLES.map(([description, category, naira, daysAgo], i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo);
    return {
      id: `sample-${Date.now()}-${i}`,
      description,
      category,
      amount: naira * 100,
      date: toISO(d),
      createdAt: Date.now() - daysAgo * 86400000,
    };
  });
}
