// Money a skill leaves, divided by every hour given to it. No tax or price rises.
export const WEEKS_PER_MONTH = 52 / 12;

export function skillReturn({ weekly, period, learn, cost, money, running, deliver, other }) {
  const cap = weekly * WEEKS_PER_MONTH;
  const startAfter = learn / cap; // months before the first pay
  const earningMonths = Math.max(0, period - startAfter);
  const monthly = money - running;
  const net = monthly * earningMonths - cost;
  const hours = Math.min(learn, cap * period) + (deliver + other) * earningMonths;
  const backAt = monthly > 0 ? startAfter + cost / monthly : null; // month the total stops being negative
  return {
    startAfter,
    earningMonths,
    monthly,
    net,
    hours,
    perHour: hours > 0 ? net / hours : 0,
    paidOnly: deliver > 0 ? monthly / deliver : null,
    backAt,
  };
}

// Slower start and weaker pay: half as long again to learn, 30% less money.
export function slowCase(d) {
  return skillReturn({ ...d, learn: d.learn * 1.5, money: d.money * 0.7 });
}
