import { useEffect, useState } from 'react';

function getISTTimeParts() {
  const now = new Date();

  const timeString = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })
    .format(now)
    .toUpperCase();

  const dateString = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(now);

  return { timeString, dateString };
}

export default function Clock() {
  const [clock, setClock] = useState(() => getISTTimeParts());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setClock(getISTTimeParts());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div
      className="ist-clock"
      role="timer"
      aria-live="off"
      aria-label={`Current Indian Standard Time: ${clock.timeString}`}
      title={`Indian Standard Time (Asia/Kolkata) — ${clock.dateString}`}
    >
      <div className="ist-clock-time-row">
        <span className="clock-pulse" aria-hidden="true" />
        <time className="ist-clock-time">{clock.timeString}</time>
      </div>
      <div className="ist-clock-meta">
        <span>India Standard Time</span>
        <span className="ist-clock-date-sep" aria-hidden="true">
          •
        </span>
        <span className="ist-clock-date">{clock.dateString}</span>
      </div>
    </div>
  );
}
