import { create } from 'zustand';
import {
  fetchCurrentProfile,
  fetchUserProfile,
  followUser,
  unfollowUser,
} from '../services/usersApi';
import { getErrorStatus } from '../services/getErrorMessage';
import type { ProfileStatKey, UserProfile } from '../types/profile';

interface ProfileStore {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  isFollowPending: boolean;
  fetchProfile: (userId: string, isOwn: boolean) => Promise<void>;
  /** Follows / unfollows the open profile. Throws if the request fails. */
  toggleFollow: (authUserId: string) => Promise<void>;
  /** Updates a counter in UserInfo after an action on another tab. */
  changeStat: (key: ProfileStatKey, delta: number) => void;
  reset: () => void;
}

const initialState = {
  profile: null,
  isLoading: false,
  error: null,
  isFollowPending: false,
};

// Only the latest request may write to the store (fast navigation between
// profiles must not show the previous user).
let lastRequestId = 0;

export const useProfileStore = create<ProfileStore>()((set, get) => ({
  ...initialState,

  fetchProfile: async (userId, isOwn) => {
    const requestId = ++lastRequestId;
    set({
      profile: null,
      isLoading: true,
      error: null,
      isFollowPending: false,
    });

    try {
      const profile = isOwn
        ? await fetchCurrentProfile()
        : await fetchUserProfile(userId);
      if (requestId !== lastRequestId) return;
      set({ profile, isLoading: false });
    } catch (error) {
      if (requestId !== lastRequestId) return;
      const status = getErrorStatus(error);
      set({
        isLoading: false,
        error:
          status === 404 || status === 400
            ? 'User not found'
            : 'Failed to load profile. Please try again.',
      });
    }
  },

  toggleFollow: async (authUserId) => {
    const { profile, isFollowPending } = get();
    if (!profile || isFollowPending) return;

    const wasFollowing = Boolean(profile.isFollowing);
    // The profile may be reloaded or changed while the request is running.
    const requestId = lastRequestId;
    set({ isFollowPending: true });

    try {
      await (wasFollowing ? unfollowUser : followUser)(authUserId, profile.id);
      set((state) =>
        requestId === lastRequestId && state.profile?.id === profile.id
          ? {
              profile: {
                ...state.profile,
                isFollowing: !wasFollowing,
                followersCount:
                  state.profile.followersCount + (wasFollowing ? -1 : 1),
              },
            }
          : {},
      );
    } finally {
      if (requestId === lastRequestId) set({ isFollowPending: false });
    }
  },

  changeStat: (key, delta) =>
    set((state) => {
      const value = state.profile?.[key];
      if (!state.profile || value === undefined) return {};
      return {
        profile: { ...state.profile, [key]: Math.max(0, value + delta) },
      };
    }),

  reset: () => {
    lastRequestId++;
    set({ ...initialState });
  },
}));
