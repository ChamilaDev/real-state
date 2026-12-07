// Build an .ics calendar file in the browser for an inspection slot such as ["Sat 13 Dec", "10:00 – 10:30am"].

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

type Clock = { h: number; m: number };

/** "10:00", "10:30am", "5:30pm" → 24h clock; a time without am/pm takes `fallback`. */
function parseClock(text: string, fallback?: "am" | "pm"): Clock & { suffix?: "am" | "pm" } {
  const m = text.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!m) throw new Error(`Unrecognised time: ${text}`);
  const suffix = (m[3]?.toLowerCase() as "am" | "pm" | undefined) ?? fallback;
  let h = Number(m[1]) % 12;
  if (suffix === "pm") h += 12;
  return { h, m: Number(m[2] ?? 0), suffix };
}

/** Next occurrence (today or later) of "13 Dec". */
function nextDate(dayLabel: string, today = new Date()) {
  const m = dayLabel.match(/(\d{1,2})\s+([A-Za-z]{3})/);
  if (!m) throw new Error(`Unrecognised date: ${dayLabel}`);
  const day = Number(m[1]);
  const month = MONTHS.indexOf(m[2].toLowerCase());
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const candidate = new Date(today.getFullYear(), month, day);
  if (candidate < start) candidate.setFullYear(candidate.getFullYear() + 1);
  return candidate;
}

const pad = (n: number) => String(n).padStart(2, "0");
const local = (d: Date, c: Clock) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(c.h)}${pad(c.m)}00`;
const escapeText = (s: string) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");

type InspectionEvent = {
  slot: [day: string, time: string];
  title: string;
  location: string;
  description: string;
  uid: string;
  timeZone: "Australia/Sydney" | "Australia/Melbourne";
};

export function buildInspectionIcs({ slot, title, location, description, uid, timeZone }: InspectionEvent) {
  const [startText, endText] = slot[1].split(/\s*[–-]\s*/);
  const end = parseClock(endText);
  const start = parseClock(startText, end.suffix);
  const date = nextDate(slot[0]);
  // Reminder at 8am the morning before.
  const minutesBefore = 24 * 60 - 8 * 60 + start.h * 60 + start.m;
  const now = new Date();
  const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Laurel & Vale//Inspections//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}-${local(date, start)}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=${timeZone}:${local(date, start)}`,
    `DTEND;TZID=${timeZone}:${local(date, end)}`,
    `SUMMARY:${escapeText(title)}`,
    `LOCATION:${escapeText(location)}`,
    `DESCRIPTION:${escapeText(description)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeText(title)}`,
    `TRIGGER:-PT${Math.floor(minutesBefore / 60)}H${minutesBefore % 60}M`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

/** Save a text file through a temporary object URL. */
export function downloadFile(filename: string, contents: string, type = "text/calendar;charset=utf-8") {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
