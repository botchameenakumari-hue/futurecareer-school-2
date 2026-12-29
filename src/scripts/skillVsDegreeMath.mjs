// Money left on two roads over the same years. No tax, inflation or investment return.
export function loanCost(loan, ratePct, studyYears, repayYears) {
  if (!(loan > 0)) return { yearly: 0, interest: 0 };
  const owed = loan * (1 + (ratePct / 100) * studyYears); // simple interest while studying, on the full loan
  const n = Math.round(repayYears * 12);
  const i = ratePct / 1200;
  const emi = i ? (owed * i) / (1 - Math.pow(1 + i, -n)) : owed / n;
  return { yearly: emi * 12, interest: emi * n - loan };
}

// Running total, month by month: { total[], earned, cost }
export function road({ months, startAfter, pay, growthPct, payBefore, cost, costMonths, extraAt = 0 }) {
  const total = [];
  let sum = 0;
  let earned = 0;
  const spread = Math.max(1, Math.min(costMonths, months));
  for (let m = 0; m < months; m++) {
    const income = m < startAfter ? payBefore : pay * Math.pow(1 + growthPct / 100, Math.floor((m - startAfter) / 12));
    earned += income;
    sum += income;
    if (m < spread) sum -= cost / spread;
    if (m === startAfter) sum -= extraAt;
    total.push(sum);
  }
  return { total, earned, cost: cost + (startAfter < months ? extraAt : 0) };
}

export function compare(d) {
  const months = Math.round(d.window * 12);
  const study = Math.round(d.years * 12);
  const loan = loanCost(d.loan, d.rate, d.years, d.repay);
  const degreeAt = (pay) =>
    road({ months, startAfter: study, pay, growthPct: d.dGrowth, payBefore: d.dPayBefore, cost: d.fees + d.living * study, costMonths: study, extraAt: loan.interest });
  const degree = degreeAt(d.dPay);
  const skill = road({ months, startAfter: Math.round(d.sMonths), pay: d.sPay, growthPct: d.sGrowth, payBefore: d.sPayBefore, cost: d.sCost, costMonths: Math.round(d.sMonths) });
  const end = (r) => r.total[r.total.length - 1];
  const gap = end(degree) - end(skill);

  // First month after study when the degree road is level or ahead, and whether it stays there.
  let catchUp = null;
  for (let m = study; m < months; m++) {
    if (degree.total[m] >= skill.total[m]) { catchUp = m + 1; break; }
  }
  const staysAhead = catchUp !== null && gap >= 0;

  // Degree starting pay that would draw the two roads level by the end.
  let need = null;
  if (end(degreeAt(0)) >= end(skill)) need = 0;
  else if (end(degreeAt(1e8)) >= end(skill)) {
    let lo = 0;
    let hi = 1e8;
    for (let k = 0; k < 60; k++) {
      const mid = (lo + hi) / 2;
      if (end(degreeAt(mid)) >= end(skill)) hi = mid; else lo = mid;
    }
    need = hi;
  }

  // Income given up: what the skill road holds at the end of study, plus fees, living and interest, less study-time pay.
  const givenUp = study > 0 && study <= months ? skill.total[study - 1] : 0;
  const fullCost = d.fees + d.living * study + loan.interest + givenUp - d.dPayBefore * study;

  return {
    degree: { earned: degree.earned, cost: degree.cost, net: end(degree) },
    skill: { earned: skill.earned, cost: skill.cost, net: end(skill) },
    gap, catchUp, staysAhead, need, givenUp, fullCost, loan,
    loanMultiple: loan.yearly ? (d.dPay * 12) / loan.yearly : null,
  };
}
