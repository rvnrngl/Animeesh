// "2d 4h", "3h 20m" or "12m" until a unix time (seconds); null once it has passed
export const timeUntil = (airingAt, now = Date.now()) => {
  const minutes = Math.ceil((airingAt * 1000 - now) / 60000);
  if (minutes <= 0) return null;
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  if (days) return `${days}d ${hours}h`;
  if (hours) return `${hours}h ${minutes % 60}m`;
  return `${minutes}m`;
};
