import { api, getErrorMessage } from '@/services/api';
import type {
  Collection,
  CollectionsQueryParams,
  CreateCollectionInput,
  UpdateCollectionInput,
} from '@/types/api';

export async function fetchCollections(
  params?: CollectionsQueryParams
): Promise<Collection[]> {
  const { data } = await api.get<Collection[]>('/collections', {
    params: params
      ? {
          status: params.status,
          minPrice: params.minPrice,
          maxPrice: params.maxPrice,
        }
      : undefined,
  });
  return data;
}

export async function fetchCollection(id: string): Promise<Collection> {
  const { data } = await api.get<Collection>(`/collections/${id}`);
  return data;
}

export async function createCollection(
  input: CreateCollectionInput
): Promise<Collection> {
  const { data } = await api.post<Collection>('/collections', input);
  return data;
}

export async function updateCollection(
  id: string,
  input: UpdateCollectionInput
): Promise<Collection> {
  const { data } = await api.patch<Collection>(`/collections/${id}`, input);
  return data;
}

export async function deleteCollection(id: string): Promise<void> {
  await api.delete(`/collections/${id}`);
}

export { getErrorMessage };
