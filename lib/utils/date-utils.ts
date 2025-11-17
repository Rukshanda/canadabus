/**
 * Helper to add ordinal suffix to day (st, nd, rd, th)
 */
export function getOrdinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

/**
 * Format today's date as readable string (e.g., "Mon, Nov 17th, 2025")
 */
export function formatTodayDate(): string {
  const todayRaw = new Date();
  const weekday = todayRaw.toLocaleString("en-US", { weekday: "short" });
  const month = todayRaw.toLocaleString("en-US", { month: "short" });
  const day = todayRaw.getDate();
  const year = todayRaw.getFullYear();

  const dayWithOrdinal = `${day}${getOrdinal(day)}`;
  return `${weekday}, ${month} ${dayWithOrdinal}, ${year}`;
}

/**
 * Format a date object as YYYY-MM-DD string
 */
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  
  return `${year}-${month}-${day}`;
}

/**
 * Parse a YYYY-MM-DD string to Date object
 */
export function parseDate(dateString: string): Date {
  return new Date(dateString);
}

/**
 * Get a human-readable date string (e.g., "Nov 17, 2025")
 */
export function formatDateReadable(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Calculate days between two dates
 */
export function daysBetween(startDate: Date, endDate: Date): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.floor((endDate.getTime() - startDate.getTime()) / msPerDay);
}
