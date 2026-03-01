import { useNavigate } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { routes } from '@/constants/routes';
import type { Collection } from '@/types/api';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { CollectionCardThumbnail } from './CollectionCardThumbnail';
import { CollectionCardPrices } from './CollectionCardPrices';
import { CollectionCardTimer } from './CollectionCardTimer';

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  const navigate = useNavigate();

  const currentBid = collection.currentHighestBid ?? collection.startingPrice;
  const bidCount = collection.bids?.length ?? collection.bidCount ?? 0;
  const isActive = collection.status === 'active';

  const onViewBids = () => {
    navigate(routes.collectionDetail(collection.id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-4 border-black bg-[#0f0f1e] shadow-[8px_8px_0_0_#000] transition-all duration-200 hover:shadow-[12px_12px_0_0_#000] hover:translate-x-[-4px] hover:translate-y-[-4px]"
    >
      <CollectionCardThumbnail collection={collection} />

      <div className="p-4 space-y-3">
        <h3 className="text-[#00f5d4] text-sm leading-relaxed">
          {collection.name}
        </h3>

        {collection.user && (
          <div className="flex items-center gap-2 border-2 border-[#8b8b9f] bg-[#1b1b2f] px-3 py-2">
            <UserAvatar user={collection.user} sizeClassName="size-5" className="shrink-0" />
            <span className="text-[#8b8b9f] text-[0.65rem] truncate" title={collection.user.name}>
              {collection.user.name}
            </span>
          </div>
        )}

        <div className="border-2 border-[#00f5d4] bg-[#1b1b2f] px-3 py-2">
          <p className="text-[#00f5d4] text-[0.65rem]">
            QTY: {collection.quantity} ITEMS
          </p>
        </div>

        <CollectionCardPrices
          startingPrice={collection.startingPrice}
          currentBid={currentBid}
          isActive={isActive}
        />

        <CollectionCardTimer endsAt={collection.endsAt} />

        <button
          type="button"
          onClick={onViewBids}
          className="w-full border-4 border-black bg-[#00f5d4] px-4 py-3 text-black text-xs
                   shadow-[4px_4px_0_0_#000] transition-all duration-75
                   hover:bg-[#2ec4b6] hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]
                   active:shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px]"
        >
          <div className="flex items-center justify-center gap-2">
            <Eye className="size-4" />
            VIEW BIDS ({bidCount})
          </div>
        </button>
      </div>
    </motion.div>
  );
}
