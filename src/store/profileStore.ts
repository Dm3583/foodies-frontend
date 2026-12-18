import { create } from 'zustand';
import {
  fetchCurrentProfile,
  fetchUserProfile,
  followUser,
  unfollowUser,
  updateAvatar,
} from '../services/usersApi';
import { getErrorStatus } from '../services/getErrorMessage';
import { useAuthStore } from './authStore';
import type { ProfileStatKey, UserProfile } from '../types/profile';

interface ProfileStore {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  isNotFound: boolean;
  isFollowPending: boolean;
  isAvatarPending: boolean;
  pendingIds: string[];
  fetchProfile: (userId: string, isOwn: boolean) => Promise<void>;
  toggleFollow: (authUserId: string) => Promise<boolean>;
  uploadAvatar: (userId: string, file: File) => Promise<boolean>;
  setFollow: (
    authUserId: string,
    targetId: string,
    follow: boolean,
  ) => Promise<boolean>;
  /** Updates a counter in UserInfo after an action on another tab. */
  changeStat: (key: ProfileStatKey, delta: number) => void;
  reset: () => void;
}

const initialState = {
  profile: null,
  isLoading: false,
  error: null,
  isNotFound: false,
  isFollowPending: false,
  isAvatarPending: false,
  pendingIds: [] as string[],
};

const withPending = (
  state: ProfileStore,
  userId: string,
  isPending: boolean,
): Partial<ProfileStore> => {
  const pendingIds = isPending
    ? [...state.pendingIds, userId]
    : state.pendingIds.filter((id) => id !== userId);
  return {
    pendingIds,
    isFollowPending: Boolean(
      state.profile && pendingIds.includes(state.profile.id),
    ),
  };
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
      isNotFound: false,
      isFollowPending: false,
    });

    try {
      const profile = isOwn
        ? await fetchCurrentProfile()
        : await fetchUserProfile(userId);
      if (requestId !== lastRequestId) return;
      set((state) => ({
        profile,
        isLoading: false,
        isFollowPending: state.pendingIds.includes(profile.id),
      }));
    } catch (error) {
      if (requestId !== lastRequestId) return;
      const status = getErrorStatus(error);
      const isNotFound = status === 404 || status === 400;
      set({
        isLoading: false,
        isNotFound,
        error: isNotFound
          ? 'User not found'
          : 'Failed to load profile. Please try again.',
      });
    }
  },

  toggleFollow: async (authUserId) => {
    const { profile, setFollow } = get();
    if (!profile) return false;
    return setFollow(authUserId, profile.id, !profile.isFollowing);
  },

  uploadAvatar: async (userId, file) => {
    if (get().isAvatarPending) return false;

    const authUser = useAuthStore.getState().user;
    if (!authUser || authUser.id !== userId) {
      throw new Error('Not authorized to update this avatar');
    }

    const requestId = lastRequestId;
    set({ isAvatarPending: true });

    try {
      const { avatar } = await updateAvatar(userId, file);
      // Do not apply an upload from a session that has ended or changed.
      const currentUser = useAuthStore.getState().user;
      if (currentUser?.id !== authUser.id) return false;
      useAuthStore.getState().setUser({ ...currentUser, avatar });

      if (requestId === lastRequestId) {
        set((state) =>
          state.profile?.id === userId
            ? { profile: { ...state.profile, avatar } }
            : {},
        );
      }
      return true;
    } finally {
      set({ isAvatarPending: false });
    }
  },

  setFollow: async (authUserId, targetId, follow) => {
    if (get().pendingIds.includes(targetId)) return false;

    // The profile may be reloaded or changed while the request is running.
    const requestId = lastRequestId;
    let isChanged = true;
    set((state) => withPending(state, targetId, true));

    try {
      await (follow ? followUser : unfollowUser)(authUserId, targetId);
    } catch (error) {
      const status = getErrorStatus(error);
      // Already followed / unfollowed in another tab: nothing to count.
      if ((follow && status === 409) || (!follow && status === 404)) {
        isChanged = false;
      } else {
        throw error;
      }
    } finally {
      set((state) => withPending(state, targetId, false));
    }

    if (requestId !== lastRequestId) return true;

    const delta = isChanged ? (follow ? 1 : -1) : 0;
    set((state) => {
      const { profile } = state;
      if (!profile) return {};

      if (profile.id === targetId) {
        return {
          profile: {
            ...profile,
            isFollowing: follow,
            followersCount: Math.max(0, profile.followersCount + delta),
          },
        };
      }

      if (profile.id === authUserId && profile.followingCount !== undefined) {
        return {
          profile: {
            ...profile,
            followingCount: Math.max(0, profile.followingCount + delta),
          },
        };
      }

      return {};
    });

    return true;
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
    set({ ...initialState, isAvatarPending: get().isAvatarPending });
  },
}));
