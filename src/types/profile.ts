// User in the followers / following lists (GET /users/following, /users/:id/followers).
export interface UserRecipeThumb {
  id: string;
  thumb: string;
}

export interface UserListItem {
  id: string;
  name: string;
  avatar: string | null;
  recipesCount: number;
  recipes: UserRecipeThumb[];
  isFollowing: boolean;
}

export type UserListType = 'followers' | 'following';

export interface UserListResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: UserListItem[];
}

// Profile shown in UserInfo (GET /users/current, GET /users/:userId).
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  recipesCount: number;
  followersCount: number;
  // Own profile only.
  favoritesCount?: number;
  followingCount?: number;
  // Another user's profile only.
  isFollowing?: boolean;
}

export type ProfileStatKey =
  'recipesCount' | 'favoritesCount' | 'followersCount' | 'followingCount';
