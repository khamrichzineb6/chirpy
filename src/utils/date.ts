const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const formatter = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });

// Nombre de jours de calendrier entre deux dates : « hier » désigne la veille,
// pas « il y a 24 à 48 heures ». L'arrondi absorbe les changements d'heure.
function calendarDaysBetween(from: Date, to: Date): number {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const end = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((end.getTime() - start.getTime()) / (DAY * 1000));
}

export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const date = new Date(iso);
  // Négatif dans le passé, comme l'attend Intl.RelativeTimeFormat.
  const seconds = Math.trunc((date.getTime() - now.getTime()) / 1000);
  const elapsed = Math.abs(seconds);

  if (elapsed < MINUTE) return formatter.format(0, "second");
  if (elapsed < HOUR) return formatter.format(Math.trunc(seconds / MINUTE), "minute");
  if (elapsed < DAY) return formatter.format(Math.trunc(seconds / HOUR), "hour");

  const days = calendarDaysBetween(now, date);
  if (Math.abs(days) < 30) return formatter.format(days, "day");
  if (Math.abs(days) < 365) return formatter.format(Math.trunc(days / 30), "month");
  return formatter.format(Math.trunc(days / 365), "year");
}
