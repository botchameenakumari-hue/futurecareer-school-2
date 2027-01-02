// Small shared helpers for the skill and financial freedom tools. Browser only.

export const rupees = (v: number) => {
  const r = Math.round(v);
  return `${r < 0 ? '-' : ''}₹${Math.abs(r).toLocaleString('en-IN')}`;
};

/** Reads a typed amount: accepts commas, spaces and the ₹ sign. Returns NaN for anything else. */
export const readNumber = (raw: string) => Number(String(raw).replace(/[₹,\s]/g, '').replace(/^rs\.?/i, ''));

type Block =
  | { h: string }
  | { p: string }
  | { list: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { copy: string; label?: string };

/** Draws plain-text blocks into the result box. Text is never treated as HTML. */
export function show(out: HTMLElement, blocks: Block[]) {
  out.replaceChildren();
  const el = (tag: string, text?: string) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    return n;
  };
  for (const b of blocks) {
    if ('h' in b) out.append(el('h3', b.h));
    else if ('p' in b) out.append(el('p', b.p));
    else if ('list' in b) {
      const ul = el('ul');
      b.list.forEach((t) => ul.append(el('li', t)));
      out.append(ul);
    } else if ('table' in b) {
      const table = el('table');
      const tr = el('tr');
      b.table.head.forEach((t) => tr.append(el('th', t)));
      const thead = el('thead');
      thead.append(tr);
      const tbody = el('tbody');
      b.table.rows.forEach((cells) => {
        const row = el('tr');
        cells.forEach((t, i) => {
          const td = el('td', t);
          td.setAttribute('data-label', b.table.head[i]);
          row.append(td);
        });
        tbody.append(row);
      });
      table.append(thead, tbody);
      out.append(table);
    } else {
      const pre = el('pre', b.copy);
      const btn = el('button', b.label || 'Copy') as HTMLButtonElement;
      btn.type = 'button';
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(b.copy);
          btn.textContent = 'Copied';
        } catch {
          btn.textContent = 'Select the text above to copy';
        }
      });
      out.append(pre, btn);
    }
  }
  out.hidden = false;
  out.focus();
}

/** Wires a tool: reveals the form, keeps inputs on this device, handles example, clear and errors. */
export function setup(
  id: string,
  example: Record<string, string>,
  run: (value: (name: string) => string, num: (name: string) => number) => Block[] | string,
) {
  const root = document.getElementById(id);
  const form = root?.querySelector('form');
  if (!root || !form) return;
  const out = root.querySelector('.fx-result') as HTMLElement;
  const err = root.querySelector('.fx-error') as HTMLElement;
  const fields = () =>
    Array.from(form.elements).filter((e) => (e as HTMLInputElement).name) as HTMLInputElement[];
  const KEY = `fcs-${id}`;
  form.hidden = false;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    fields().forEach((f) => {
      if (typeof saved[f.name] === 'string') f.value = saved[f.name];
    });
  } catch {}
  form.addEventListener('input', () => {
    out.hidden = true;
    err.hidden = true;
    try {
      localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(fields().map((f) => [f.name, f.value]))));
    } catch {}
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = (n: string) => ((form.elements.namedItem(n) as HTMLInputElement)?.value || '').trim();
    const num = (n: string) => Math.max(0, readNumber(value(n)) || 0);
    // A number box the browser cannot read (for example "45,000" or "5k") reports an empty value.
    // Say so plainly instead of asking for a box the person has already filled in.
    const unreadable = fields().find((f) => (f as HTMLInputElement).validity?.badInput);
    if (unreadable) {
      const label = unreadable.closest('label');
      const name = (label?.firstChild?.textContent || label?.textContent || 'one of the boxes').trim().replace(/\s+/g, ' ');
      err.textContent = `Please check "${name}": type numbers only, without commas or the ₹ sign.`;
      err.hidden = false;
      out.hidden = true;
      unreadable.focus();
      return;
    }
    const result = run(value, num);
    if (typeof result === 'string') {
      err.textContent = result;
      err.hidden = false;
      out.hidden = true;
      return;
    }
    err.hidden = true;
    show(out, result);
  });
  root.querySelector('[data-example]')?.addEventListener('click', () => {
    form.reset();
    fields().forEach((f) => {
      if (example[f.name] !== undefined) f.value = example[f.name];
    });
    form.requestSubmit();
  });
  root.querySelector('[data-clear]')?.addEventListener('click', () => {
    form.reset();
    try {
      localStorage.removeItem(KEY);
    } catch {}
    out.hidden = true;
    err.hidden = true;
  });
}
