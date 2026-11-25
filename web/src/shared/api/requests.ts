import { api } from './client';
import type {
  ListingRequest,
  RequestCreatePayload,
  RequestStatus,
} from '../../entities/request/types';

export const requestsApi = {
  list: () => api.get<ListingRequest[]>('/requests/').then((r) => r.data),
  get: (id: number) =>
    api.get<ListingRequest>(`/requests/${id}`).then((r) => r.data),
  create: (data: RequestCreatePayload) =>
    api.post<ListingRequest>('/requests/', data).then((r) => r.data),
  update: (id: number, status: RequestStatus) =>
    api.patch<ListingRequest>(`/requests/${id}`, { status }).then((r) => r.data),
  remove: (id: number) => api.delete(`/requests/${id}`),
};