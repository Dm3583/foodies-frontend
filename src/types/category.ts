// Recipe category as returned by GET /api/categories (BE-07)
export interface Category {
  id: string;
  name: string;
  thumb: string | null;
  description: string | null;
}
