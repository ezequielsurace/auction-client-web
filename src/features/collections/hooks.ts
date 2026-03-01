import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import type { CollectionsQueryParams } from '@/types/api';
import {
  fetchCollections,
  fetchCollection,
  createCollection,
  updateCollection,
  deleteCollection,
  getErrorMessage,
} from './api';
import { useToast } from '@/context/ToastContext';

export const collectionsKeys = {
  all: ['collections'] as const,
  list: (params?: CollectionsQueryParams) =>
    [...collectionsKeys.all, 'list', params] as const,
  detail: (id: string) => [...collectionsKeys.all, 'detail', id] as const,
};

export function useCollections(params?: CollectionsQueryParams) {
  return useQuery({
    queryKey: collectionsKeys.list(params),
    queryFn: () => fetchCollections(params),
  });
}

export function useCollection(id: string | undefined, enabled = true) {
  return useQuery({
    queryKey: collectionsKeys.detail(id ?? ''),
    queryFn: () => fetchCollection(id!),
    enabled: enabled && !!id,
  });
}

export function useCreateCollection() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: createCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: collectionsKeys.all });
      showToast('Collection created!', 'success');
    },
    onError: (error) => {
      showToast(getErrorMessage(error), 'error');
    },
  });
}

export function useUpdateCollection() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Parameters<typeof updateCollection>[1] }) =>
      updateCollection(id, input),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: collectionsKeys.all });
      queryClient.invalidateQueries({ queryKey: collectionsKeys.detail(id) });
      showToast('Collection updated!', 'success');
    },
    onError: (error) => {
      showToast(getErrorMessage(error), 'error');
    },
  });
}

export function useDeleteCollection() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: deleteCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: collectionsKeys.all });
      showToast('Collection deleted.', 'info');
    },
    onError: (error) => {
      showToast(getErrorMessage(error), 'error');
    },
  });
}
