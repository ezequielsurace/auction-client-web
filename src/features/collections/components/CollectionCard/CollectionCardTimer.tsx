import { Clock } from 'lucide-react';
import { useCountdown } from '@/hooks/useCountdown';

interface CollectionCardTimerProps {
  endsAt: string;
}

export function CollectionCardTimer({ endsAt }: CollectionCardTimerProps) {
  const { secondsLeft, formatted, formattedFull } = useCountdown(endsAt);

  return (
    <div className="border-2 border-[#ff206e] bg-[#1b1b2f] px-3 py-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <Clock className="size-3 text-[#ff206e]" />
          <span className="text-[#ff206e] text-[0.65rem] font-bold uppercase">
            TIME LEFT
          </span>
        </div>
        <span
          className="text-[#ff206e] text-[0.7rem] font-mono font-bold text-right whitespace-nowrap"
          title={secondsLeft > 0 ? formattedFull : undefined}
        >
          {secondsLeft > 0 ? formatted : '0s'}
        </span>
      </div>
    </div>
  );
}
