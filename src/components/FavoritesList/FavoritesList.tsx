import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchFavorites } from '../../services/favoritesApi';
import { getErrorMessage } from '../../services/getErrorMessage';
import { useFavoritesStore } from '../../store/favoritesStore';
import { useAuthStore } from '../../store/authStore';
import type { FavoritesListResponse } from '../../types/favorite';
import RecipePreview from '../RecipePreview/RecipePreview';
import RecipePreviewSkeleton from '../RecipePreview/RecipePreviewSkeleton/RecipePreviewSkeleton';
import Pagination from '../Pagination/Pagination';
import EmptyState from '../EmptyState/EmptyState';
import Button from '../Button/Button';
import { notify } from '../Notification/notify';
import css from './FavoritesList.module.css';

interface FavoritesListProps {
  onFavoriteRemoved: () => void;
}

const PAGE_LIMIT = 9;

export default function FavoritesList(props: FavoritesListProps) {
  const userId = useAuthStore((state) => state.user?.id);

  if (!userId) return null;

  return <FavoritesListContent key={userId} {...props} />;
}

function FavoritesListContent({ onFavoriteRemoved }: FavoritesListProps) {
  const navigate = useNavigate();

  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const [page, setPage] = useState(1);
  const [result, setResult] = useState<FavoritesListResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);

  const removingRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const loadFavorites = async () => {
      try {
        const response = await fetchFavorites(page, PAGE_LIMIT);

        if (cancelled) return;

        if (page > Math.max(1, response.totalPages)) {
          setPage(Math.max(1, response.totalPages));
          return;
        }

        // Every recipe returned by BE-19 is already a favorite.
        useFavoritesStore.setState((state) => ({
          statuses: {
            ...state.statuses,
            ...Object.fromEntries(
              response.data
                .filter((recipe) => !state.pending[recipe.id])
                .map((recipe) => [recipe.id, true]),
            ),
          },
        }));

        setResult(response);
        setError(null);
        setIsLoading(false);
      } catch (error) {
        if (cancelled) return;

        setError(
          getErrorMessage(error, 'Failed to load favorites. Please try again.'),
        );

        setIsLoading(false);
      }
    };

    void loadFavorites();

    return () => {
      cancelled = true;
    };
  }, [page, revision]);

  const reload = () => {
    setIsLoading(true);
    setError(null);
    setRevision((previous) => previous + 1);
  };

  const handlePageChange = (nextPage: number) => {
    if (removingRef.current || nextPage === page) return;

    setIsLoading(true);
    setError(null);
    setPage(nextPage);
  };

  const handleOpen = (recipeId: string) => {
    navigate(`/recipe/${recipeId}`);
  };

  const handleRemove = async (recipeId: string) => {
    if (removingRef.current || !result) return;

    // Do not accidentally add a recipe that is no longer a favorite.
    const { statuses, pending } = useFavoritesStore.getState();

    if (statuses[recipeId] !== true || pending[recipeId]) {
      notify.error('Favorite status has changed. Please try again.');
      reload();
      return;
    }

    removingRef.current = true;
    setRemovingId(recipeId);

    try {
      const success = await toggleFavorite(recipeId);

      if (!success) {
        notify.error(
          useFavoritesStore.getState().error ??
            'Failed to remove recipe from favorites.',
        );

        return;
      }

      onFavoriteRemoved();

      notify.success('Recipe removed from favorites.');

      if (result.data.length === 1 && page > 1) {
        setIsLoading(true);
        setPage(page - 1);
      } else {
        reload();
      }
    } finally {
      removingRef.current = false;
      setRemovingId(null);
    }
  };

  if (isLoading) {
    return <RecipePreviewSkeleton />;
  }

  if (error) {
    return (
      <div className={css.messageWrapper}>
        <p className={css.error} role='alert'>
          {error}
        </p>

        <Button variant='outline' onClick={reload}>
          Try again
        </Button>
      </div>
    );
  }

  if (!result?.data.length) {
    return (
      <EmptyState className={css.empty}>
        You have not added any recipes to your favorites yet.
      </EmptyState>
    );
  }

  return (
    <div className={css.favoritesList}>
      <ul className={css.list}>
        {result.data.map((recipe) => (
          <li key={recipe.id}>
            <RecipePreview
              recipe={recipe}
              onOpen={handleOpen}
              onRemove={handleRemove}
              removeLabel='Remove from favorites'
              isRemoving={removingId !== null}
            />
          </li>
        ))}
      </ul>

      <Pagination
        page={page}
        totalPages={result.totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
