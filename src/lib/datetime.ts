const IST = "Asia/Kolkata";

export function formatDateIST(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

function formatTimeIST(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(new Date(iso))
    .replace(/\s?(am|pm)$/i, (m) => ` ${m.trim().toUpperCase()}`);
}

/** "4:00 – 6:00 PM", or "11:00 AM – 1:00 PM" when the meridiem changes. */
export function formatTimeRangeIST(startIso: string, endIso: string) {
  const start = formatTimeIST(startIso);
  const end = formatTimeIST(endIso);
  const sameMeridiem = start.slice(-2) === end.slice(-2);
  return `${sameMeridiem ? start.slice(0, -3) : start} – ${end}`;
}
