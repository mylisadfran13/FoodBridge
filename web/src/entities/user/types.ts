export type UserRole = 'organization' | 'recipient';

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  city: string;
  created_at: string;
  updated_at: string;
}