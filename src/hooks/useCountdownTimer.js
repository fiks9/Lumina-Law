import { useEffect, useMemo, useState } from 'react';

const getTimeParts = (targetDate) => {
  const distance = Math.max(targetDate.getTime() - Date.now(), 0);
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);

  return { days, hours, minutes, seconds, isExpired: distance === 0 };
};

export function useCountdownTimer(targetDate) {
  const fallbackDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    date.setHours(23, 59, 59, 999);
    return date;
  }, []);

  const deadline = targetDate ?? fallbackDate;
  const [timeLeft, setTimeLeft] = useState(() => getTimeParts(deadline));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(getTimeParts(deadline));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [deadline]);

  return timeLeft;
}
