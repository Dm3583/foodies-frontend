import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchUserRecipes, deleteRecipe } from '../../services/recipesApi';
import { getErrorMessage } from '../../services/getErrorMessage';
import type { UserRecipesResponse } from '../../types/recipe';
import RecipePreview from '../RecipePreview/RecipePreview';
import RecipePreviewSkeleton from '../RecipePreview/RecipePreviewSkeleton/RecipePreviewSkeleton';
import Pagination from '../Pagination/Pagination';
import EmptyState from '../EmptyState/EmptyState';
import Button from '../Button/Button';
import { notify } from '../Notification/notify';
import css from './UserRecipes.module.css';

interface UserRecipesProps {
  userId: string;
  isOwnProfile: boolean;
  onRecipeDeleted: () => void;
}

const PAGE_LIMIT = 9;

export default function UserRecipes(props: UserRecipesProps) {
  return <UserRecipesContent key={props.userId} {...props} />;
}

function UserRecipesContent({
  userId,
  isOwnProfile,
  onRecipeDeleted,
}: UserRecipesProps) {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [result, setResult] = useState<UserRecipesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadRecipes = async () => {
      try {
        const response = await fetchUserRecipes(userId, page, PAGE_LIMIT);

        if (cancelled) return;

        if (page > Math.max(1, response.totalPages)) {
          setPage(Math.max(1, response.totalPages));
          return;
        }

        setResult(response);
        setError(null);
        setIsLoading(false);
      } catch (error) {
        if (cancelled) return;

        setError(
          getErrorMessage(error, 'Failed to load recipes. Please try again.'),
        );

        setIsLoading(false);
      }
    };

    void loadRecipes();

    return () => {
      cancelled = true;
    };
  }, [userId, page, revision]);

  const reload = () => {
    setIsLoading(true);
    setError(null);
    setRevision((previous) => previous + 1);
  };

  const handlePageChange = (nextPage: number) => {
    if (deletingId || nextPage === page) return;

    setIsLoading(true);
    setError(null);
    setPage(nextPage);
  };

  const handleOpen = (recipeId: string) => {
    navigate(`/recipe/${recipeId}`);
  };

  const handleDelete = async (recipeId: string) => {
    if (!isOwnProfile || deletingId) return;

    setDeletingId(recipeId);

    try {
      await deleteRecipe(recipeId);
    } catch (error) {
      notify.error(
        getErrorMessage(error, 'Failed to delete recipe. Please try again.'),
      );

      setDeletingId(null);
      return;
    }

    setDeletingId(null);
    reload();
    notify.success('Recipe deleted successfully.');
    onRecipeDeleted();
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
        {isOwnProfile
          ? 'You have not added any recipes yet.'
          : 'This user has not added any recipes yet.'}
      </EmptyState>
    );
  }

  return (
    <div className={css.userRecipes}>
      <ul className={css.list}>
        {result.data.map((recipe) => (
          <li key={recipe.id}>
            <RecipePreview
              recipe={recipe}
              onOpen={handleOpen}
              onRemove={isOwnProfile ? handleDelete : undefined}
              isRemoving={deletingId !== null}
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
