// Presumptive tax for a specified profession, tax year 2026-27, new regime.
// Income-tax Act 2025: sections 58(2) Table Sl. No. 3, 156 and 202. Cess 4%.
const SLABS = [
  [400000, 0],
  [800000, 0.05],
  [1200000, 0.1],
  [1600000, 0.15],
  [2000000, 0.2],
  [2400000, 0.25],
  [Infinity, 0.3],
];

export function newRegimeTax(total) {
  let tax = 0;
  let floor = 0;
  for (const [top, rate] of SLABS) {
    if (total > floor) tax += (Math.min(total, top) - floor) * rate;
    floor = top;
  }
  // Section 156(2): rebate up to 12 lakh, then relief just above it.
  if (total <= 1200000) tax -= Math.min(tax, 60000);
  else tax = Math.min(tax, total - 1200000);
  return { beforeCess: tax, cess: tax * 0.04, total: tax * 1.04 };
}

export function receiptLimit(cashShare) {
  return cashShare <= 5 ? 7500000 : 5000000;
}

export function estimate({ receipts, cashShare, profit, other }) {
  const limit = receiptLimit(cashShare);
  const half = receipts / 2;
  const hasProfit = profit !== null;
  const declared = hasProfit ? Math.max(half, profit) : half;
  const totalIncome = declared + other;
  const lower = hasProfit && profit < half ? { totalIncome: profit + other, ...newRegimeTax(profit + other) } : null;
  return { limit, overLimit: receipts > limit, half, declared, totalIncome, tax: newRegimeTax(totalIncome), lower };
}
