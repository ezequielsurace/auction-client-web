import { useParams, Link } from 'react-router-dom';
import { routes } from '@/constants/routes';
import { Logo } from '@/components/Logo';
import { StatusBadge } from '@/components/ui/Badge';
import { Countdown } from '@/components/ui/Countdown';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { useCollection } from '../hooks';
import { useBids, useCreateBid, useAcceptBid, useRejectBid } from '@/features/bids/hooks';
import { BidList } from '@/features/bids/components/BidList';
import { PlaceBidForm } from '@/features/bids/components/PlaceBidForm';
import { useAuth } from '@/context/AuthContext';

function formatPrice(price: string): string {
  const n = parseFloat(price);
  if (Number.isNaN(n)) return price;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export function CollectionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user, isAuthenticated } = useAuth();
  const { data: collection, isLoading, error } = useCollection(id);
  const bidsQuery = useBids(id ?? '', !collection?.bids);
  const createBid = useCreateBid(id ?? '');
  const acceptBid = useAcceptBid(id ?? '');
  const rejectBid = useRejectBid(id ?? '');

  const bids = collection?.bids ?? bidsQuery.data ?? [];
  const bidsLoading = collection?.bids === undefined && bidsQuery.isLoading;

  if (isLoading || !id) {
    return (
      <div className="min-h-screen bg-[#1b1b2f] flex items-center justify-center">
        <p className="text-[#00f5d4] font-bold animate-pulse">LOADING...</p>
      </div>
    );
  }

  if (error || !collection) {
    return (
      <div className="min-h-screen bg-[#1b1b2f] flex flex-col items-center justify-center gap-4">
        <p className="text-[#e71d36] text-sm">COLLECTION NOT FOUND.</p>
        <Link to={routes.home}>
          <button
            type="button"
            className="border-4 border-black bg-[#00f5d4] px-6 py-2 text-black text-xs
                     shadow-[4px_4px_0_0_#000] hover:bg-[#2ec4b6] hover:shadow-[6px_6px_0_0_#000]
                     hover:translate-x-[-2px] hover:translate-y-[-2px]"
          >
            BACK TO LIST
          </button>
        </Link>
      </div>
    );
  }

  const isOwner = user?.id === collection.userId;
  const isActive = collection.status === 'active';

  return (
    <div className="min-h-screen bg-[#1b1b2f]">
      <header className="border-b-4 border-black bg-[#0f0f1e] px-3 py-3 sm:p-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
          <Logo to={routes.home} className="shrink-0" />
          <Link to={routes.home} className="shrink-0">
            <button
              type="button"
              className="border-4 border-black bg-[#2a2a3e] px-3 py-1.5 sm:px-4 sm:py-2 text-white text-[0.65rem] sm:text-xs
                       shadow-[4px_4px_0_0_#000] hover:bg-[#3a3a4e] hover:shadow-[6px_6px_0_0_#000]
                       hover:translate-x-[-2px] hover:translate-y-[-2px]"
            >
              ← BACK TO LIST
            </button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
        {/* Collection card — single column, full content width */}
        <section className="border-4 border-black bg-[#0f0f1e] overflow-hidden shadow-[8px_8px_0_0_#000]">
          <div className="aspect-video sm:aspect-[2/1] bg-[#2a2a3e] flex items-center justify-center">
            {collection.imageUrl ? (
              <img
                src={collection.imageUrl}
                alt={collection.name}
                className="w-full h-full object-cover"
                style={{ imageRendering: 'pixelated' }}
              />
            ) : (
              <span className="text-[#8b8b9f] text-xs">NO IMAGE</span>
            )}
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <h1 className="text-sm sm:text-base font-bold text-[#00f5d4] uppercase leading-tight">
                {collection.name}
              </h1>
              <StatusBadge status={collection.status} />
            </div>
            {collection.description && (
              <p className="text-xs text-white/90 mb-5 max-w-2xl">
                {collection.description}
              </p>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="border-2 border-black bg-[#1b1b2f] p-3">
                <span className="text-[#8b8b9f] text-[0.65rem] block mb-1">QUANTITY</span>
                <p className="font-bold text-white text-xs">{collection.quantity}</p>
              </div>
              <div className="border-2 border-black bg-[#1b1b2f] p-3">
                <span className="text-[#8b8b9f] text-[0.65rem] block mb-1">START</span>
                <p className="font-bold text-white text-xs">
                  ${formatPrice(collection.startingPrice)}
                </p>
              </div>
              <div className="border-2 border-black bg-[#1b1b2f] p-3 border-[#ffe66d]/30">
                <span className="text-[#8b8b9f] text-[0.65rem] block mb-1">HIGHEST BID</span>
                <p className="font-bold text-[#ffe66d] text-xs">
                  ${formatPrice(
                    collection.currentHighestBid ?? collection.startingPrice
                  )}
                </p>
              </div>
              <div className="border-2 border-black bg-[#1b1b2f] p-3 border-[#ff206e]/30">
                <span className="text-[#8b8b9f] text-[0.65rem] block mb-1">ENDS</span>
                <p className="font-bold text-[#ff206e] text-xs">
                  <Countdown endsAt={collection.endsAt} daysHoursFormat />
                </p>
              </div>
            </div>
            {collection.user && (
              <div className="mt-4 flex items-center gap-3 border-2 border-black bg-[#1b1b2f] p-3">
                <span className="text-[#8b8b9f] text-[0.65rem] shrink-0">OWNER</span>
                <UserAvatar user={collection.user} sizeClassName="size-8" className="shrink-0" />
                <span className="font-bold text-white text-xs truncate" title={collection.user.name}>
                  {collection.user.name}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Place bid — any authenticated user who is not the collection owner */}
        {isActive && isAuthenticated && !isOwner && (
          <section
            className="border-4 border-black bg-[#0f0f1e] p-5 sm:p-6 shadow-[6px_6px_0_0_#000]"
            aria-label="Place a bid"
          >
            <h2 className="text-[#00f5d4] text-xs font-bold mb-4 pb-2 border-b-2 border-[#00f5d4]">
              PLACE BID
            </h2>
            <div className="max-w-sm">
              <PlaceBidForm
                collectionId={collection.id}
                currentHighest={
                  collection.currentHighestBid ?? collection.startingPrice
                }
                onSubmit={(price) => createBid.mutate(price)}
                isPending={createBid.isPending}
              />
            </div>
          </section>
        )}

        {/* Bids list — same width, clear section */}
        <section
          className="border-4 border-black bg-[#0f0f1e] p-5 sm:p-6 shadow-[6px_6px_0_0_#000]"
          aria-label="Bids on this collection"
        >
          <div className="flex items-center justify-between gap-4 mb-4 pb-2 border-b-2 border-[#00f5d4]">
            <h2 className="text-[#00f5d4] text-xs font-bold">
              BIDS
            </h2>
            {!bidsLoading && (
              <span className="text-[#8b8b9f] text-[0.65rem]">
                {bids.length} {bids.length === 1 ? 'bid' : 'bids'}
              </span>
            )}
          </div>
          {bidsLoading ? (
            <p className="text-[#8b8b9f] text-[0.65rem] py-4">LOADING BIDS...</p>
          ) : (
            <BidList
              bids={bids}
              isCollectionOwner={isOwner}
              onAccept={(bidId) => acceptBid.mutate(bidId)}
              onReject={(bidId) => rejectBid.mutate(bidId)}
              acceptPendingId={
                acceptBid.isPending ? acceptBid.variables : undefined
              }
              rejectPendingId={
                rejectBid.isPending ? rejectBid.variables : undefined
              }
              highestBidPrice={collection.currentHighestBid}
            />
          )}
        </section>
      </main>
    </div>
  );
}
