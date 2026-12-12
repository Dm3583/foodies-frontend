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
