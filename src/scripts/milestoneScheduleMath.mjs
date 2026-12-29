// Turns a price, a deposit and up to four stages into amounts and the unpaid work at risk.
export function milestonePlan({ total, dep, stages }) {
  if (!(total > 0)) return { error: 'Enter a total price above zero, in rupees.' };
  if (!(dep >= 0 && dep < 100)) return { error: 'Enter a deposit from 0 to 99 percent.' };
  if (!stages.length) return { error: 'Fill in at least one stage with a name, a payment percent and a work percent.' };
  if (stages.some((s) => !s.name || !(s.pay >= 0) || !(s.work > 0))) {
    return { error: 'Each stage you use needs a name, a payment percent and a work percent above zero.' };
  }
  const paySum = dep + stages.reduce((a, s) => a + s.pay, 0);
  const workSum = stages.reduce((a, s) => a + s.work, 0);
  if (Math.abs(paySum - 100) > 0.01) return { error: `Deposit and stage payments must add up to 100 percent. They add up to ${Math.round(paySum * 100) / 100} now.` };
  if (Math.abs(workSum - 100) > 0.01) return { error: `Work shares must add up to 100 percent. They add up to ${Math.round(workSum * 100) / 100} now.` };
  const depAmount = Math.round((total * dep) / 100);
  let paid = depAmount;
  let done = 0;
  let worst = { amount: 0, stage: '' };
  const rows = stages.map((s, i) => {
    const amount = i === stages.length - 1 ? Math.round(total) - paid : Math.round((total * s.pay) / 100);
    done += s.work;
    const unpaid = Math.max(0, Math.round((total * done) / 100) - paid);
    if (unpaid > worst.amount) worst = { amount: unpaid, stage: s.name };
    paid += amount;
    return { name: s.name, amount, pay: s.pay, unpaid };
  });
  return { depAmount, rows, worst };
}
