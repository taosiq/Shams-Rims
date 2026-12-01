const DAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function formatRange(entry) {
  return entry.open ? `${formatTime(entry.open)} – ${formatTime(entry.close)}` : "Closed";
}

// Current weekday and minutes-past-midnight in the shop's time zone.
export function nowInZone(timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type)?.value;
  return {
    day: DAY_INDEX[get("weekday")],
    minutes: (Number(get("hour")) % 24) * 60 + Number(get("minute")),
  };
}

export function getOpenStatus(hours, timeZone) {
  const { day, minutes } = nowInZone(timeZone);
  const entryFor = (d) => hours.find((h) => h.days.includes(d));
  const today = entryFor(day);

  if (today?.open && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, day, text: `Open now · until ${formatTime(today.close)}` };
  }

  for (let offset = 0; offset < 8; offset += 1) {
    const d = (day + offset) % 7;
    const entry = entryFor(d);
    if (!entry?.open) continue;
    if (offset === 0 && minutes >= toMinutes(entry.open)) continue;
    const when = offset === 0 ? "today" : offset === 1 ? "tomorrow" : DAY_NAMES[d];
    return { open: false, day, text: `Closed · opens ${when} at ${formatTime(entry.open)}` };
  }
  return { open: false, day, text: "Closed" };
}
