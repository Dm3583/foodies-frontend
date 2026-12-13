import RecipeCard from '../RecipeCard/RecipeCard';
import type { RecipeCardData } from '../../types/recipe';
import css from './RecipeList.module.css';

interface RecipeListProps {
  recipes: RecipeCardData[];
}

// TODO(FE-27): connect favorites store after #20 is merged
// (loadStatuses for the ids of the page, toggleFavorite on click)
const handleFavoriteClick = () => {};

export default function RecipeList({ recipes }: RecipeListProps) {
  return (
    <ul className={css.recipeList}>
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard
            recipe={recipe}
            isFavorite={false}
            onFavoriteClick={handleFavoriteClick}
          />
        </li>
      ))}
    </ul>
  );
}
