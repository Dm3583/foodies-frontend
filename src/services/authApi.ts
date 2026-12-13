import axios from 'axios';
import apiClient, { BASE_URL } from './httpClient';
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  TokenPair,
} from '../types/auth';
import type { User } from '../types/user';

// The refresh call goes through a bare client without interceptors, so a 401
// from /auth/refresh can never trigger another refresh (no infinite loop).
const refreshClient = axios.create({ baseURL: BASE_URL, timeout: 10000 });

// POST /api/auth/register → 201 { accessToken, refreshToken, user }
export async function registerRequest(
  payload: RegisterPayload,
): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>(
    '/auth/register',
    payload,
  );
  return data;
}

// POST /api/auth/login → 200 { accessToken, refreshToken, user }
export async function loginRequest(
  payload: LoginPayload,
): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', payload);
  return data;
}

// POST /api/auth/refresh → 200 { accessToken, refreshToken }
export async function refreshRequest(refreshToken: string): Promise<TokenPair> {
  const { data } = await refreshClient.post<TokenPair>('/auth/refresh', {
    refreshToken,
  });
  return data;
}

// POST /api/auth/logout → 204 (requires the access token)
export async function logoutRequest(): Promise<void> {
  await apiClient.post('/auth/logout');
}

// GET /api/auth/me → 200 User (requires the access token)
export async function fetchCurrentUser(): Promise<User> {
  const { data } = await apiClient.get<User>('/auth/me');
  return data;
}
