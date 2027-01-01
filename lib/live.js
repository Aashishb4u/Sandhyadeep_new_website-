// A post goes live at 10:00 India time on its date, as on the old site.
export const isLive = (date, now = Date.now()) => Date.parse(`${date}T10:00+05:30`) <= now;
