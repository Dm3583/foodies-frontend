import apiClient, { UPLOAD_TIMEOUT } from './httpClient';
import type {
  UserListResponse,
  UserListType,
  UserProfile,
} from '../types/profile';

const userPath = (userId: string) => `/users/${encodeURIComponent(userId)}`;

// GET /api/users/current → own profile with all four counters
export async function fetchCurrentProfile(): Promise<UserProfile> {
  const { data } = await apiClient.get<UserProfile>('/users/current');
  return data;
}

// GET /api/users/:userId → another user's profile with isFollowing
export async function fetchUserProfile(userId: string): Promise<UserProfile> {
  const { data } = await apiClient.get<UserProfile>(userPath(userId));
  return data;
}

// POST /api/users/:userId/follow and DELETE /api/users/:userId/unfollow (BE-21):
// :userId is the logged-in user, the profile owner goes in followedUserId.
export async function followUser(
  authUserId: string,
  followedUserId: string,
): Promise<void> {
  await apiClient.post(`${userPath(authUserId)}/follow`, { followedUserId });
}

export async function unfollowUser(
  authUserId: string,
  followedUserId: string,
): Promise<void> {
  await apiClient.delete(`${userPath(authUserId)}/unfollow`, {
    data: { followedUserId },
  });
}

// GET /api/users/:userId/followers and /api/users/:userId/following (BE-20, BE-27)
export async function fetchUserList(
  userId: string,
  type: UserListType,
  page: number,
  limit: number,
): Promise<UserListResponse> {
  const { data } = await apiClient.get<UserListResponse>(
    `${userPath(userId)}/${type}`,
    { params: { page, limit } },
  );
  return data;
}

// PATCH /api/users/:userId/avatar (BE-17)
export async function updateAvatar(
  userId: string,
  avatarFile: File,
): Promise<{ avatar: string }> {
  // Do not set the multipart `Content-Type` manually: the browser supplies its boundary.
  const body = new FormData();
  body.append('avatar', avatarFile);

  const { data } = await apiClient.patch<{ avatar: string }>(
    `${userPath(userId)}/avatar`,
    body,
    { timeout: UPLOAD_TIMEOUT },
  );
  return data;
}
