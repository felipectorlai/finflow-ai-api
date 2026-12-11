export type Period = "week" | "month" | "year";

export const PERIODS: Period[] = ["week", "month", "year"];

export function isPeriod(value: unknown): value is Period {
  return PERIODS.includes(value as Period);
}

/**
 * Returns the [start, end) range of the current period and of the one before it.
 * Boundaries use the server's local time, so set TZ (e.g. America/Sao_Paulo) in production.
 */
export function getPeriodRange(period: Period, now = new Date()) {
  if (period === "week") {
    const day = now.getDay();
    const diff = day === 0 ? 6 : day - 1;

    const start = new Date(now);
    start.setDate(now.getDate() - diff);
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(start.getDate() + 7);

    const previousStart = new Date(start);
    previousStart.setDate(start.getDate() - 7);

    return { start, end, previousStart };
  }

  if (period === "month") {
    return {
      start: new Date(now.getFullYear(), now.getMonth(), 1),
      end: new Date(now.getFullYear(), now.getMonth() + 1, 1),
      previousStart: new Date(now.getFullYear(), now.getMonth() - 1, 1),
    };
  }

  return {
    start: new Date(now.getFullYear(), 0, 1),
    end: new Date(now.getFullYear() + 1, 0, 1),
    previousStart: new Date(now.getFullYear() - 1, 0, 1),
  };
}

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Parses a transaction date sent by the client.
 * - "YYYY-MM-DD" is stored at 12:00 UTC, which falls on the same calendar day
 *   in every time zone from UTC-11 to UTC+11 (Brazil included).
 * - Any other value must be a full ISO 8601 date-time.
 * Returns undefined when no date was sent.
 */
export function parseTransactionDate(value: unknown): Date | undefined {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  if (typeof value !== "string") {
    throw new Error("Invalid date. Use YYYY-MM-DD or an ISO 8601 date-time");
  }

  const dateOnly = DATE_ONLY.exec(value);

  if (dateOnly) {
    const [, year, month, day] = dateOnly.map(Number);
    const date = new Date(Date.UTC(year, month - 1, day, 12));

    if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
      throw new Error("Invalid date. Use YYYY-MM-DD or an ISO 8601 date-time");
    }

    return date;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime()) || !value.includes("T")) {
    throw new Error("Invalid date. Use YYYY-MM-DD or an ISO 8601 date-time");
  }

  return date;
}
