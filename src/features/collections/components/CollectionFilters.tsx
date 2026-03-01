import { useState } from 'react';
import type { CollectionStatus } from '@/types/api';
import { PixelInput } from '@/components/ui/PixelInput';

export interface CollectionFiltersState {
  status?: CollectionStatus;
  min_price?: string;
  max_price?: string;
}

interface CollectionFiltersProps {
  value: CollectionFiltersState;
  onChange: (filters: CollectionFiltersState) => void;
}

const STATUS_OPTIONS: { value: '' | CollectionStatus; label: string }[] = [
  { value: '', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'ended', label: 'Ended' },
  { value: 'closed', label: 'Closed' },
  { value: 'cancelled', label: 'Cancelled' },
];

export function CollectionFilters({ value, onChange }: CollectionFiltersProps) {
  const [status, setStatus] = useState<'' | CollectionStatus>(value.status ?? '');
  const [minPrice, setMinPrice] = useState(value.min_price ?? '');
  const [maxPrice, setMaxPrice] = useState(value.max_price ?? '');

  const apply = () => {
    onChange({
      status: status || undefined,
      min_price: minPrice.trim() || undefined,
      max_price: maxPrice.trim() || undefined,
    });
  };

  const clear = () => {
    setStatus('');
    setMinPrice('');
    setMaxPrice('');
    onChange({});
  };

  return (
    <div className="border-4 border-black bg-[#0f0f1e] p-4 shadow-[4px_4px_0_0_#000]">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label className="block text-[0.65rem] uppercase text-[#8b8b9f] mb-1">
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as '' | CollectionStatus)}
            className="border-2 border-black bg-[#1b1b2f] text-white px-3 py-2 text-[0.65rem] focus:outline-none focus:border-[#00f5d4]"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value || 'all'} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="w-24">
          <PixelInput
            label="Min $"
            type="number"
            min="0"
            step="0.01"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="0"
          />
        </div>
        <div className="w-24">
          <PixelInput
            label="Max $"
            type="number"
            min="0"
            step="0.01"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="—"
          />
        </div>
        <button
          type="button"
          onClick={apply}
          className="border-4 border-black bg-[#00f5d4] px-4 py-2 text-black text-[0.65rem]
                   shadow-[4px_4px_0_0_#000] transition-all duration-75
                   hover:bg-[#2ec4b6] hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                   active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]"
        >
          APPLY
        </button>
        <button
          type="button"
          onClick={clear}
          className="border-4 border-black bg-[#2a2a3e] px-4 py-2 text-white text-[0.65rem]
                   shadow-[4px_4px_0_0_#000] transition-all duration-75
                   hover:bg-[#3a3a4e] hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                   active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]"
        >
          CLEAR
        </button>
      </div>
    </div>
  );
}
