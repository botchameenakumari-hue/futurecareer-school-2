// Turns collected dollar prices into a range. Used by UsdRateRange.astro.
export function parsePrices(text) {
  const values = [];
  const skipped = [];
  String(text || '')
    .split(/[\n;]+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((line) => {
      const clean = line.replace(/(\d),(?=\d{3}\b)/g, '$1');
      const found = clean.match(/^\$?\s*(\d+(?:\.\d+)?)\b/);
      const n = found ? Number(found[1]) : NaN;
      if (n > 0) values.push(n);
      else skipped.push(line);
    });
  return { values: values.sort((a, b) => a - b), skipped };
}

const at = (sorted, share) => {
  const pos = (sorted.length - 1) * share;
  const low = Math.floor(pos);
  const high = Math.ceil(pos);
  return sorted[low] + (sorted[high] - sorted[low]) * (pos - low);
};

export function summary(sorted) {
  if (!sorted.length) return null;
  return {
    count: sorted.length,
    min: sorted[0],
    max: sorted[sorted.length - 1],
    low: at(sorted, 0.25),
    mid: at(sorted, 0.5),
    high: at(sorted, 0.75),
  };
}

export function readRange({ paid, asked, floor }) {
  const buyer = summary(paid);
  const seller = summary(asked);
  if (!buyer && !seller) return { status: 'empty' };
  if (!buyer || buyer.count < 3) return { status: 'thin', buyer, seller };
  let status = 'ok';
  if (floor > 0 && floor > buyer.high) status = 'floor-above';
  else if (floor > 0 && floor > buyer.mid) status = 'floor-upper';
  const from = floor > 0 ? Math.max(buyer.mid, floor) : buyer.mid;
  const to = Math.max(buyer.high, from);
  return { status, buyer, seller, from, to };
}
