import { api } from './client';
import type { User, UserRole } from '../../entities/user/types';

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  city: string;
}

export const authApi = {
  register: (data: RegisterPayload) =>
    api.post<TokenResponse>('/auth/register', data).then((r) => r.data),
  login: (email: string, password: string) =>
    api.post<TokenResponse>('/auth/login', { email, password }).then((r) => r.data),
  logout: () => api.post('/auth/logout' ),
  me: () => api.get<User>('/auth/me').then((r) => r.data),
};