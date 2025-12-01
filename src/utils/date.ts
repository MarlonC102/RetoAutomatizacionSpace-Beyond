export function parseDateSpec(spec: string, base: Date = new Date()): Date {
  const trimmed = (spec ?? '').trim();

  const rel = /^\+(\d+)d$/i.exec(trimmed);
  if (rel) {
    const days = Number(rel[1]);
    const d = new Date(base);
    d.setDate(d.getDate() + days);
    return d;
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split('-').map(n => Number(n));
    return new Date(y, m - 1, d);
  }

  const parsed = new Date(trimmed);
  if (!isNaN(parsed.getTime())) return parsed;

  throw new Error(`Unsupported date spec: "${spec}" (use +Nd or YYYY-MM-DD)`);
}
