import { useMemo } from 'react';
import { StatusBadge } from '@/components/ui/Badge';
import { UserAvatar } from '@/components/ui/UserAvatar';
import type { Bid } from '@/types/api';

function formatPrice(price: string): string {
  const n = parseFloat(price);
  if (Number.isNaN(n)) return price;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

interface BidListProps {
  bids: Bid[];
  /** True when the current user is the collection owner (can accept/reject bids). */
  isCollectionOwner: boolean;
  onAccept: (bidId: string) => void;
  onReject?: (bidId: string) => void;
  acceptPendingId?: string;
  rejectPendingId?: string;
  highestBidPrice?: string | null;
}

export function BidList({
  bids,
  isCollectionOwner,
  onAccept,
  onReject,
  acceptPendingId,
  rejectPendingId,
  highestBidPrice,
}: BidListProps) {
  const sortedBids = useMemo(() => {
    return [...bids].sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
  }, [bids]);

  if (sortedBids.length === 0) {
    return (
      <div className="py-6 text-center">
        <p className="text-[#8b8b9f] text-[0.65rem]">NO BIDS YET.</p>
        <p className="text-[#6b6b7f] text-[0.65rem] mt-1">BIDS WILL APPEAR HERE ONCE PLACED</p>
      </div>
    );
  }

  const canAcceptOrReject = isCollectionOwner;
  const isPending = (bid: Bid) => bid.status === 'pending';

  return (
    <ul className="space-y-1.5">
      {sortedBids.map((bid, index) => {
        const isHighest =
          highestBidPrice != null &&
          parseFloat(bid.price) >= parseFloat(highestBidPrice);
        const showActions = canAcceptOrReject && isPending(bid);
        const anyPending = acceptPendingId !== undefined || rejectPendingId !== undefined;
        const isAccepting = acceptPendingId === bid.id;
        const isRejecting = rejectPendingId === bid.id;

        return (
          <li
            key={bid.id}
            className={`flex items-center justify-between gap-3 px-3 py-2 border-2 border-black ${
              isHighest
                ? 'bg-[#00f5d4]/10 border-[#00f5d4]/50'
                : 'bg-[#1b1b2f] shadow-[2px_2px_0_0_#000]'
            }`}
          >
            <div className="min-w-[80px] flex-1 flex items-center gap-3 overflow-hidden">
              <span className="text-[#8b8b9f] text-[0.65rem] tabular-nums shrink-0">
                {index + 1}.
              </span>
              <div className="flex items-center gap-2 min-w-0 overflow-hidden">
                <UserAvatar user={bid.user} sizeClassName="size-6" className="shrink-0" />
                <div className="min-w-0 overflow-hidden">
                  <p className="text-white text-[0.65rem] font-bold truncate uppercase" title={bid.user?.name ?? 'Unknown'}>
                    {bid.user?.name ?? 'Unknown'}
                  </p>
                  <p className="text-[#00f5d4] text-[0.65rem] font-bold mt-0.5">
                    ${formatPrice(bid.price)}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <StatusBadge
                status={bid.status as 'pending' | 'accepted' | 'rejected'}
                className="text-[0.6rem] px-1.5 py-0.5"
              />
              {showActions && (
                <>
                  <button
                    type="button"
                    onClick={() => onAccept(bid.id)}
                    disabled={anyPending}
                    className="border-2 border-black bg-[#00f5d4] px-3 py-1 text-black text-[0.65rem] font-bold
                             shadow-[2px_2px_0_0_#000] hover:bg-[#2ec4b6] hover:shadow-[3px_3px_0_0_#000]
                             disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isAccepting ? '…' : 'ACCEPT'}
                  </button>
                  {onReject && (
                    <button
                      type="button"
                      onClick={() => onReject(bid.id)}
                      disabled={anyPending}
                      className="border-2 border-black bg-[#e71d36] px-3 py-1 text-white text-[0.65rem] font-bold
                               shadow-[2px_2px_0_0_#000] hover:bg-[#ff206e] hover:shadow-[3px_3px_0_0_#000]
                               disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isRejecting ? '…' : 'REJECT'}
                    </button>
                  )}
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
