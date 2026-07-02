// src/lib/money.js
export function formatMoney(minor, currency = 'usd') {
  const major = (minor / 100).toFixed(2);
  const sym = { usd: '$', eur: '€', gbp: '£', nok: 'kr ' }[currency] || '';
  return `${sym}${major}`;
}
