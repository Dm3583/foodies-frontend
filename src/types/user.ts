// Current user as returned by /auth/register, /auth/login and /auth/me.
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
}
