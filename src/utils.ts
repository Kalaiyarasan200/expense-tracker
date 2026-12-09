/** Returns a date string (YYYY-MM-DD) in the user's local timezone. */
export function localDate(d: Date = new Date()): string {
    const offsetMs = d.getTimezoneOffset() * 60_000;
    return new Date(d.getTime() - offsetMs).toISOString().slice(0, 10);
}

export function currentMonth(): string {
    return localDate().slice(0, 7);
}

export function isValidDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function formatMoney(amount: number): string {
    return `$${amount.toFixed(2)}`;
}