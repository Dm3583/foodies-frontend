import { useEffect } from 'react';
import RecipeCard from '../RecipeCard/RecipeCard';
import { notify } from '../Notification/notify';
import { useAuthStore } from '../../store/authStore';
import { useFavoritesStore } from '../../store/favoritesStore';
import type { RecipeCardData } from '../../types/recipe';
import css from './RecipeList.module.css';

interface RecipeListProps {
  recipes: RecipeCardData[];
}

export default function RecipeList({ recipes }: RecipeListProps) {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const userId = useAuthStore((state) => state.user?.id);

  const statuses = useFavoritesStore((state) => state.statuses);
  const pending = useFavoritesStore((state) => state.pending);
  const loadStatuses = useFavoritesStore((state) => state.loadStatuses);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  useEffect(() => {
    if (!isLoggedIn || !userId || recipes.length === 0) return;

    void loadStatuses(recipes.map((recipe) => recipe.id));
  }, [isLoggedIn, userId, recipes, loadStatuses]);

  const handleFavoriteClick = async (recipeId: string) => {
    if (!isLoggedIn || !userId) return;

    const success = await toggleFavorite(recipeId);

    const auth = useAuthStore.getState();

    if (auth.user?.id !== userId || !auth.isLoggedIn) return;

    if (!success) {
      const favoriteError = useFavoritesStore.getState().error;

      if (favoriteError) {
        notify.error(favoriteError);
      }
    }
  };

  return (
    <ul className={css.recipeList}>
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard
            recipe={recipe}
            isFavorite={isLoggedIn && (statuses[recipe.id] ?? false)}
            isFavoritePending={isLoggedIn && (pending[recipe.id] ?? false)}
            onFavoriteClick={handleFavoriteClick}
          />
        </li>
      ))}
    </ul>
  );
}
