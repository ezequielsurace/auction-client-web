import { api, getErrorMessage } from '@/services/api';
import type { Bid, CreateBidInput } from '@/types/api';

export async function fetchBids(collectionId: string): Promise<Bid[]> {
  const { data } = await api.get<Bid[]>('/bids', {
    params: { collectionId: collectionId },
  });
  return data;
}

export async function createBid(input: CreateBidInput): Promise<Bid> {
  const { data } = await api.post<Bid>('/bids', {
    collectionId: input.collectionId,
    price: input.price,
  });
  return data;
}

export async function acceptBid(collectionId: string, bidId: string): Promise<Bid> {
  const { data } = await api.post<Bid>(
    `/collections/${collectionId}/bids/${bidId}/accept`
  );
  return data;
}

export async function rejectBid(collectionId: string, bidId: string): Promise<Bid> {
  const { data } = await api.post<Bid>(
    `/collections/${collectionId}/bids/${bidId}/reject`
  );
  return data;
}

export { getErrorMessage };
