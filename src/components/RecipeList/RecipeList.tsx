import css from './RecipeList.module.css';

interface RecipeListProps {
  // Selected category id, null = all categories. Goes to
  // GET /api/recipes?category=<id> (BE-09).
  categoryId?: string | null;
}

export default function RecipeList({ categoryId = null }: RecipeListProps) {
  return (
    <div className={css.recipeList} data-category-id={categoryId ?? 'all'}>
      {/* TODO (FE-11): fetch and render recipes for categoryId */}
    </div>
  );
}
