import type { Bid } from './bid';
import type { User } from './user';

export type CollectionStatus = 'active' | 'ended' | 'closed' | 'cancelled';

export interface Collection {
  id: string;
  name: string;
  description?: string | null;
  imageUrl?: string | null;
  quantity: number;
  startingPrice: string;
  currentHighestBid?: string | null;
  status: CollectionStatus;
  endsAt: string;
  createdAt: string;
  updatedAt: string;
  userId?: string;
  /** Owner (populated by API when available) */
  user?: User | null;
  /** Optional bid count when provided by API (e.g. for card "VIEW BIDS (N)") */
  bidCount?: number;
  /** Bids when returned by GET /collections/:id */
  bids?: Bid[];
}

export interface CreateCollectionInput {
  name: string;
  description?: string | null;
  imageUrl?: string | null;
  quantity: number;
  startingPrice: string;
  endsAt: string;
}

export interface UpdateCollectionInput extends Partial<CreateCollectionInput> {
  status?: CollectionStatus;
}

export interface CollectionsQueryParams {
  status?: CollectionStatus;
  minPrice?: string;
  maxPrice?: string;
}
