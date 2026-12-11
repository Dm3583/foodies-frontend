import type { User } from './user';

// Request / response shapes of the /api/auth endpoints (foodies-backend).

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

// POST /auth/refresh → TokenPair (the refresh token is rotated on every call).
export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

// POST /auth/register (201) and POST /auth/login (200).
export interface AuthResponse extends TokenPair {
  user: User;
}
