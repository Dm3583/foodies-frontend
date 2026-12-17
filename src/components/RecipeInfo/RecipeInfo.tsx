import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { RecipeDetails } from '../../types/recipe';
import { useAuthStore } from '../../store/authStore';
import { useFavoritesStore } from '../../store/favoritesStore';
import { notify } from '../Notification/notify';
import Button from '../Button/Button';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import Icon from '../Icon/Icon';
import RecipeIngredients from '../RecipeIngredients/RecipeIngredients';
import RecipeMainInfo from '../RecipeMainInfo/RecipeMainInfo';
import RecipePreparation from '../RecipePreparation/RecipePreparation';
import css from './RecipeInfo.module.css';

interface RecipeInfoProps {
  recipe: RecipeDetails;
}

// Desktop: photo on the left, all details on the right. Mobile/tablet: one column.
export default function RecipeInfo({ recipe }: RecipeInfoProps) {
  const recipeId = recipe.id;

  const navigate = useNavigate();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const userId = useAuthStore((state) => state.user?.id);

  const canEdit = isLoggedIn && userId === recipe.owner.id;

  const isFavorite = useFavoritesStore(
    (state) => state.statuses[recipeId] ?? false,
  );
  const isPending = useFavoritesStore(
    (state) => state.pending[recipeId] ?? false,
  );
  const loadStatuses = useFavoritesStore((state) => state.loadStatuses);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  useEffect(() => {
    if (!isLoggedIn || !userId) return;

    void loadStatuses([recipeId]);
  }, [isLoggedIn, userId, recipeId, loadStatuses]);

  const handleFavoriteClick = async () => {
    if (!isLoggedIn || !userId) return;

    const success = await toggleFavorite(recipeId);

    const auth = useAuthStore.getState();

    if (auth.user?.id !== userId || !auth.isLoggedIn) return;

    if (!success) {
      const error = useFavoritesStore.getState().error;

      if (error) {
        notify.error(error);
      }
    }
  };

  return (
    <div className={css.recipeInfo}>
      <RecipeMainInfo
        title={recipe.title}
        description={recipe.description}
        thumb={recipe.thumb}
        time={recipe.time}
        category={recipe.category}
        owner={recipe.owner}
      />

      <RecipeIngredients ingredients={recipe.ingredients} />

      <RecipePreparation
        instructions={recipe.instructions}
        favoriteButton={
          <>
            {canEdit && (
              <Button
                variant='outlineLight'
                size='lgCompact'
                className={css.editButton}
                onClick={() => navigate(`/recipe/${recipeId}/edit`)}
              >
                <Icon name='edit' size={18} />
                Edit
              </Button>
            )}
            <FavoriteButton
              variant='text'
              isFavorite={isLoggedIn && isFavorite}
              isLoading={isLoggedIn && isPending}
              onClick={handleFavoriteClick}
            />
          </>
        }
      />
    </div>
  );
}
