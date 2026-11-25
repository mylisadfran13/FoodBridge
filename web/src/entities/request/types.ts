export type RequestStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled';

export interface ListingRequest {
  id: number;
  message: string | null;
  status: RequestStatus;
  listing_id: number;
  recipient_id: number;
  created_at: string;
  updated_at: string;
  listing_title: string;
  listing_organization_id: number;
  recipient_name: string;
}

export interface RequestCreatePayload {
  listing_id: number;
  message?: string | null;
}