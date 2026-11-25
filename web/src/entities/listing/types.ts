export type ListingType = 'free' | 'discount';
export type ListingStatus = 'active' | 'closed';

export interface Listing {
  id: number;
  title: string;
  description: string;
  category: string;
  type: ListingType;
  discount_percent: number | null;
  quantity: string;
  expires_at: string;
  address: string;
  city: string;
  status: ListingStatus;
  organization_id: number;
  organization_name: string;
  created_at: string;
  updated_at: string;
}

export interface ListingCreatePayload {
  title: string;
  description: string;
  category: string;
  type: ListingType;
  discount_percent?: number | null;
  quantity: string;
  expires_at: string;
  address: string;
  city: string;
}

export type ListingUpdatePayload = Partial<ListingCreatePayload> & {
  status?: ListingStatus;
};