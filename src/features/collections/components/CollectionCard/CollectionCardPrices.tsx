import { TrendingUp } from 'lucide-react';
import { formatPrice } from '@/utils/format';

interface CollectionCardPricesProps {
  startingPrice: string;
  currentBid: string;
  isActive: boolean;
}

export function CollectionCardPrices({
  startingPrice,
  currentBid,
  isActive,
}: CollectionCardPricesProps) {
  const startingPriceNum = formatPrice(startingPrice);
  const currentBidNum = formatPrice(currentBid);

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[0.65rem]">
        <span className="text-[#8b8b9f]">START:</span>
        <span className="text-white">${startingPriceNum}</span>
      </div>

      <div
        className={`border-2 px-3 py-2 ${
          isActive
            ? 'border-[#ffe66d] bg-[#ffe66d]/10 animate-[pulse-glow_2s_ease-in-out_infinite]'
            : 'border-[#2ec4b6] bg-[#2ec4b6]/10'
        }`}
        style={{
          color: isActive ? '#ffe66d' : '#2ec4b6',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-3" />
            <span className="text-[0.65rem]">HIGHEST BID</span>
          </div>
          <span className="text-sm font-bold">${currentBidNum}</span>
        </div>
      </div>
    </div>
  );
}
