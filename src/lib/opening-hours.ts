// Imports may contain a JSON string inside a JSONB value. Ignore malformed schedules.
export function openingHours(input: unknown): string[] {
  let value = input;
  for (let depth = 0; depth < 2 && typeof value === "string"; depth++) {
    const line = value.trim();
    if (!line) return [];
    if (!/^[{["]/.test(line)) return [line];
    try { value = JSON.parse(line); } catch { return []; }
  }
  if (Array.isArray(value)) return value.filter((v): v is string => typeof v === "string" && !!v.trim());
  if (!value || typeof value !== "object") return [];
  const schedule = value as Record<string, unknown>;
  const weekdays = schedule.weekday_text ?? schedule.weekdayDescriptions;
  if (Array.isArray(weekdays)) return openingHours(weekdays);
  return Object.entries(schedule).flatMap(([day, hours]) => {
    if (!/^(all days|daily|weekdays|weekends|mon(day)?|tue(sday)?|wed(nesday)?|thu(rsday)?|fri(day)?|sat(urday)?|sun(day)?)$/i.test(day)) return [];
    const text = Array.isArray(hours) ? openingHours(hours).join(", ") : typeof hours === "string" ? hours.trim() : "";
    return text ? [day + ": " + text] : [];
  });
}
