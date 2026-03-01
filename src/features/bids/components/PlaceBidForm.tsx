import { useState } from 'react';
import { PixelInput } from '@/components/ui/PixelInput';

interface PlaceBidFormProps {
  collectionId: string;
  currentHighest: string;
  onSubmit: (price: string) => void;
  isPending: boolean;
}

export function PlaceBidForm({
  currentHighest,
  onSubmit,
  isPending,
}: PlaceBidFormProps) {
  const [price, setPrice] = useState('');
  const minBid = parseFloat(currentHighest);
  const validMin = !Number.isNaN(minBid);
  const minBidPlusOne = validMin ? parseFloat((minBid + 0.01).toFixed(2)) : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = parseFloat(price);
    if (Number.isNaN(value) || (validMin && value < minBidPlusOne)) return;
    onSubmit(price.trim());
    setPrice('');
  };

  const value = parseFloat(price);
  const isInvalid =
    price.trim() !== '' &&
    (Number.isNaN(value) || value <= 0 || (validMin && value < minBidPlusOne));

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <PixelInput
        label="Your bid ($)"
        type="number"
        min={minBidPlusOne}
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder={validMin ? `Min $${minBidPlusOne.toFixed(2)}` : '0.00'}
        error={
          isInvalid
            ? validMin
              ? `Must be higher than $${minBid.toFixed(2)}`
              : 'Enter a valid amount'
            : undefined
        }
      />
      <button
        type="submit"
        disabled={isPending || isInvalid || !price.trim()}
        className="w-full border-4 border-black bg-[#00f5d4] px-4 py-3 text-black text-xs
                 shadow-[4px_4px_0_0_#000] transition-all duration-75
                 hover:bg-[#2ec4b6] hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                 active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]
                 disabled:opacity-50 disabled:pointer-events-none"
      >
        {isPending ? 'PLACING...' : 'PLACE BID'}
      </button>
    </form>
  );
}
