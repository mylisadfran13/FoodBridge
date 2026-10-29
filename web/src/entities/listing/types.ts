export type ListingType = 'free' | 'discount';

export interface Listing {
  id: number;
  title: string;
  description: string;
  category: string;
  type: ListingType;
  discountPercent?: number;
  quantity: string;
  expiresAt: string;
  address: string;
  city: string;
  organizationName: string;
}