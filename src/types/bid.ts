import type { User } from './user';

export type BidStatus = 'pending' | 'accepted' | 'rejected';

export interface Bid {
  id: string;
  collectionId: string;
  userId: string;
  price: string;
  status: BidStatus;
  createdAt: string;
  updatedAt: string;
  user?: User;
}

export interface CreateBidInput {
  collectionId: string;
  price: string;
}
