// Weekly capacity sums for the freelancer capacity planner.
export const WEEKS_PER_MONTH = 52 / 12;
const round = (v) => Math.round(v * 10) / 10;

export function capacity({ hours, plan = 70, sell = 0, admin = 0, peak = 0, clients = [], newWork = 0, newExtra = 0 }) {
  const list = clients
    .map((c, i) => ({ name: c.name || `Client ${i + 1}`, hours: (c.work || 0) + (c.extra || 0), money: c.money || 0 }))
    .filter((c) => c.hours > 0 || c.money > 0);
  const busy = list.filter((c) => c.hours > 0);
  const current = busy.reduce((a, c) => a + c.hours, 0);
  const plannable = (hours * plan) / 100;
  const budget = plannable - sell - admin;
  const free = budget - current;
  const entered = newWork + newExtra;
  const newLoad = entered > 0 ? entered : busy.length ? current / busy.length : 0;
  const fits = newLoad > 0 ? Math.max(0, Math.floor(free / newLoad + 1e-9)) : null;
  const heavy = (load) => load * (1 + peak / 100) + sell + admin;
  const paid = list.filter((c) => c.money > 0);
  const income = paid.reduce((a, c) => a + c.money, 0);
  const rates = paid
    .filter((c) => c.hours > 0)
    .map((c) => ({ name: c.name, hours: c.hours, rate: Math.round(c.money / (c.hours * WEEKS_PER_MONTH)) }))
    .sort((a, b) => a.rate - b.rate);
  const top = paid.length ? paid.reduce((a, c) => (c.money > a.money ? c : a)) : null;
  return {
    count: list.length,
    missingHours: list.length - busy.length,
    plannable: round(plannable),
    budget: round(budget),
    current: round(current),
    free: round(free),
    newLoad: round(newLoad),
    fromAverage: entered === 0 && newLoad > 0,
    fits,
    short: newLoad > 0 ? round(Math.max(0, newLoad - free)) : 0,
    heavyNow: round(heavy(current)),
    heavyWithNew: round(heavy(current + newLoad)),
    rates,
    top: top ? { name: top.name, share: Math.round((top.money / income) * 100) } : null,
  };
}
