import apiClient from './httpClient';
import type { UserProfile } from '../types/profile';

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
