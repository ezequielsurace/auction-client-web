import { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function getTimeLeft(endsAt: string): TimeLeft {
  const end = new Date(endsAt).getTime();
  const now = Date.now();
  const diff = Math.max(0, end - now);

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return { days, hours, minutes, seconds, expired: false };
}

function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

export interface CountdownProps {
  endsAt: string;
  onExpire?: () => void;
  className?: string;
  /** Inline compact (e.g. "01:59:52") */
  compact?: boolean;
  /** Render as HH:MM:SS for card time-left style */
  clockFormat?: boolean;
  /** Render as "X days Y hours" */
  daysHoursFormat?: boolean;
}

function formatClock(timeLeft: TimeLeft): string {
  const totalHours = timeLeft.days * 24 + timeLeft.hours;
  return `${pad(totalHours)}:${pad(timeLeft.minutes)}:${pad(timeLeft.seconds)}`;
}

function formatDaysHours(timeLeft: TimeLeft): string {
  const { days, hours, minutes, seconds } = timeLeft;
  const parts: string[] = [];
  if (days > 0) parts.push(`${days} day${days !== 1 ? 's' : ''}`);
  if (hours > 0) parts.push(`${hours} hour${hours !== 1 ? 's' : ''}`);
  if (minutes > 0) parts.push(`${minutes} minute${minutes !== 1 ? 's' : ''}`);
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds} second${seconds !== 1 ? 's' : ''}`);
  return parts.join(' ');
}

export function Countdown({
  endsAt,
  onExpire,
  className = '',
  compact = false,
  clockFormat = false,
  daysHoursFormat = false,
}: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(endsAt));

  useEffect(() => {
    const interval = setInterval(() => {
      const next = getTimeLeft(endsAt);
      setTimeLeft(next);
      if (next.expired && onExpire) onExpire();
    }, 1000);
    return () => clearInterval(interval);
  }, [endsAt, onExpire]);

  if (timeLeft.expired) {
    const expiredClass = clockFormat ? 'text-[#0f0f0f]' : 'text-[#ff0040]';
    return (
      <span
        className={`font-bold uppercase text-xs ${expiredClass} ${className}`}
      >
        Ended
      </span>
    );
  }

  if (clockFormat) {
    return (
      <span className={`font-mono font-bold text-xs ${className}`}>
        {formatClock(timeLeft)}
      </span>
    );
  }

  if (daysHoursFormat) {
    return (
      <span className={`font-bold text-xs ${className}`}>
        {formatDaysHours(timeLeft)}
      </span>
    );
  }

  if (compact) {
    return (
      <span
        className={`font-mono text-[#00ffff] font-bold text-xs ${className}`}
        title={`${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m ${timeLeft.seconds}s`}
      >
        {timeLeft.days > 0 && `${timeLeft.days}d `}
        {pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
      </span>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-1 font-mono text-[#00ffff] font-bold text-xs ${className}`}
    >
      {timeLeft.days > 0 && (
        <>
          <span className="bg-[#0d0d0d] px-1.5 py-0.5 border border-[#2d2d44]">
            {pad(timeLeft.days)}
          </span>
          <span className="text-[#6b6b6b]">d</span>
        </>
      )}
      <span className="bg-[#0d0d0d] px-1.5 py-0.5 border border-[#2d2d44]">
        {pad(timeLeft.hours)}
      </span>
      <span className="text-[#6b6b6b]">h</span>
      <span className="bg-[#0d0d0d] px-1.5 py-0.5 border border-[#2d2d44]">
        {pad(timeLeft.minutes)}
      </span>
      <span className="text-[#6b6b6b]">m</span>
      <span className="bg-[#0d0d0d] px-1.5 py-0.5 border border-[#2d2d44] animate-pulse">
        {pad(timeLeft.seconds)}
      </span>
      <span className="text-[#6b6b6b]">s</span>
    </div>
  );
}
