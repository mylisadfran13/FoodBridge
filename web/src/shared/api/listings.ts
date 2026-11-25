import { api } from './client';
import type {
  Listing,
  ListingCreatePayload,
  ListingType,
  ListingUpdatePayload,
} from '../../entities/listing/types';

export interface ListListingsParams {
  city?: string;
  category?: string;
  type?: ListingType;
  organization_id?: number;
  skip?: number;
  limit?: number;
}

export interface FilterOptions {
  cities: string[];
  categories: string[];
}

export const listingsApi = {
  list: (params?: ListListingsParams) =>
    api.get<Listing[]>('/listings/', { params }).then((r) => r.data),
  get: (id: number) =>
    api.get<Listing>(`/listings/${id}`).then((r) => r.data),
  create: (data: ListingCreatePayload) =>
    api.post<Listing>('/listings/', data).then((r) => r.data),
  update: (id: number, data: ListingUpdatePayload) =>
    api.patch<Listing>(`/listings/${id}`, data).then((r) => r.data),
  remove: (id: number) => api.delete(`/listings/${id}`),
  getFilters: () =>
    api.get<FilterOptions>('/listings/filters').then((r) => r.data),
};