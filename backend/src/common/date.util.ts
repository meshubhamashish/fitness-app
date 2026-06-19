/** Returns today's date as YYYY-MM-DD (local time). */
export function today(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export const DEFAULT_USER_ID = 'user-1';

/** Returns an array of date strings for N days ending on endDateStr (local time). */
export function getPastDates(endDateStr: string, numDays: number): string[] {
  const dates: string[] = [];
  const [yyyy, mm, dd] = endDateStr.split('-').map(Number);
  const date = new Date(yyyy, mm - 1, dd);

  for (let i = numDays - 1; i >= 0; i--) {
    const d = new Date(date.getTime());
    d.setDate(date.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    dates.push(`${y}-${m}-${day}`);
  }
  return dates;
}

/** Returns an array of YYYY-MM month strings for N months ending on endDateStr (local time). */
export function getPastMonths(endDateStr: string, numMonths: number): string[] {
  const months: string[] = [];
  const [yyyy, mm] = endDateStr.split('-').map(Number);

  for (let i = numMonths - 1; i >= 0; i--) {
    const d = new Date(yyyy, mm - 1 - i, 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    months.push(`${y}-${m}`);
  }
  return months;
}
