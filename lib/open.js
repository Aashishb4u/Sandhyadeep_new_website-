// Opening hours: Sunday to Friday, 10 AM to 7 PM, India time (UTC+5:30, no daylight saving).
export function isOpen(now) {
  const india = new Date(now.getTime() + 5.5 * 3600e3);
  const hour = india.getUTCHours();
  return india.getUTCDay() !== 6 && hour >= 10 && hour < 19;
}
