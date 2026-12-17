import { useEffect, useState } from 'react';

function formatIst(date) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '';
  }
}

export function useIstClock() {
  const [time, setTime] = useState(() => formatIst(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatIst(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
