import type { User } from './user';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  avatarUrl?: string | null;
}

export interface AuthResponse {
  user: User;
  access_token: string;
}
