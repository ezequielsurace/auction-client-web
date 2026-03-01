export type UserRole = 'admin' | 'common';

export interface User {
  id: string;
  name: string;
  email: string;
  role?: UserRole;
  avatarUrl?: string | null;
}
