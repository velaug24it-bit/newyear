import { useEffect, useState } from 'react';

// Target: January 1, 2027 at 00:00:00 Asia/Kolkata (UTC+05:30)
const TARGET_TIMESTAMP = Date.parse('2027-01-01T00:00:00+05:30');

function computeTimeState(nowMs) {
  const diff = TARGET_TIMESTAMP - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isCompleted: true,
      totalRemainingMs: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isCompleted: false,
    totalRemainingMs: diff,
  };
}

export function useCountdown() {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeState(Date.now()));

  useEffect(() => {
    const update = () => {
      setTimeLeft(computeTimeState(Date.now()));
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return {
    ...timeLeft,
    targetIso: '2027-01-01T00:00:00+05:30',
  };
}
