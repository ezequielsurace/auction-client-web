import type { Collection } from '@/types/api';

interface CollectionCardThumbnailProps {
  collection: Pick<Collection, 'name' | 'imageUrl' | 'status'>;
}

const STATUS_STYLES: Record<string, string> = {
  active: 'border-2 border-black bg-[#2ec4b6] text-black',
  ended: 'border-2 border-black bg-[#8b8b9f] text-white',
  closed: 'border-2 border-black bg-[#8b8b9f] text-white',
  scheduled: 'border-2 border-black bg-[#e71d36] text-white',
};

export function CollectionCardThumbnail({ collection }: CollectionCardThumbnailProps) {
  const thumbnail = collection.imageUrl ?? '';
  const statusLabel = collection.status.toUpperCase();
  const statusBadgeStyle = STATUS_STYLES[collection.status] ?? STATUS_STYLES.scheduled;

  return (
    <div className="relative aspect-square border-b-4 border-black bg-[#2a2a3e] overflow-hidden">
      {thumbnail ? (
        <img
          src={thumbnail}
          alt={collection.name}
          className="size-full object-cover"
          style={{ imageRendering: 'pixelated' }}
        />
      ) : (
        <div className="size-full flex items-center justify-center text-[#6b6b6b] text-[10px]">
          No image
        </div>
      )}
      <div
        className={`absolute top-2 right-2 px-3 py-1 text-[0.65rem] font-bold shadow-[2px_2px_0_0_#000] ${statusBadgeStyle}`}
      >
        {statusLabel}
      </div>
    </div>
  );
}
