export const getDayOfWeek = (date: Date): string => {
  const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  return days[date.getDay()];
};

export const getCurrentTimeValue = (date: Date): number => {
  return date.getHours() * 60 + date.getMinutes();
};

export const parseTime = (timeStr: string): number => {
  const [hour, minutePart] = timeStr.split(':');
  if (!minutePart) return 0;
  const minute = parseInt(minutePart.substring(0, 2));
  const period = minutePart.substring(2).toUpperCase();
  let hour24 = parseInt(hour);

  if (period === 'PM' && hour24 !== 12) {
    hour24 += 12;
  }
  if (period === 'AM' && hour24 === 12) {
    hour24 = 0;
  }
  return hour24 * 60 + minute;
};
