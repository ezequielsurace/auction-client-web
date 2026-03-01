import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchBids, createBid, acceptBid, rejectBid, getErrorMessage } from './api';
import { collectionsKeys } from '@/features/collections/hooks';
import { useToast } from '@/context/ToastContext';

export const bidsKeys = {
  list: (collectionId: string) =>
    ['bids', 'list', collectionId] as const,
};

export function useBids(collectionId: string | undefined, enabled = true) {
  return useQuery({
    queryKey: bidsKeys.list(collectionId ?? ''),
    queryFn: () => fetchBids(collectionId!),
    enabled: enabled && !!collectionId,
  });
}

export function useCreateBid(collectionId: string) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (price: string) => createBid({ collectionId, price }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: bidsKeys.list(collectionId),
      });
      queryClient.invalidateQueries({
        queryKey: collectionsKeys.detail(collectionId),
      });
      queryClient.invalidateQueries({ queryKey: collectionsKeys.all });
      showToast('Bid placed!', 'success');
    },
    onError: (error) => {
      showToast(getErrorMessage(error), 'error');
    },
  });
}

export function useAcceptBid(collectionId: string) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (bidId: string) => acceptBid(collectionId, bidId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: bidsKeys.list(collectionId),
      });
      queryClient.invalidateQueries({
        queryKey: collectionsKeys.detail(collectionId),
      });
      queryClient.invalidateQueries({ queryKey: collectionsKeys.all });
      showToast('Bid accepted!', 'success');
    },
    onError: (error) => {
      showToast(getErrorMessage(error), 'error');
    },
  });
}

export function useRejectBid(collectionId: string) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (bidId: string) => rejectBid(collectionId, bidId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: bidsKeys.list(collectionId),
      });
      queryClient.invalidateQueries({
        queryKey: collectionsKeys.detail(collectionId),
      });
      queryClient.invalidateQueries({ queryKey: collectionsKeys.all });
      showToast('Bid rejected.', 'success');
    },
    onError: (error) => {
      showToast(getErrorMessage(error), 'error');
    },
  });
}
