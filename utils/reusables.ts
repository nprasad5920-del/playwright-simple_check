// Pure helper functions that do NOT need a page object.
// Page related actions belong in pages/BasePage.ts. Check both files before adding anything.

export function uniqueId(prefix = 'id'): string {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}

export function addDays(days: number, from: Date = new Date()): Date {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return d;
}

export function formatDate(
  date: Date,
  locale = 'en-IN',
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' },
): string {
  return date.toLocaleDateString(locale, options);
}

export async function retryAsync<T>(
  fn: () => Promise<T> | T,
  { retries = 3, delayMs = 500 }: { retries?: number; delayMs?: number } = {},
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw lastError;
}
