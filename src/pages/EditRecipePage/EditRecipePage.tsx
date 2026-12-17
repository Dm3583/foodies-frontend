import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { isAxiosError, isCancel } from 'axios';
import RecipeForm from '../../components/RecipeForm/RecipeForm';
import MainTitle from '../../components/MainTitle/MainTitle';
import PathInfo from '../../components/PathInfo/PathInfo';
import Subtitle from '../../components/Subtitle/Subtitle';
import NotFoundPage from '../NotFoundPage/NotFoundPage';
import AddRecipePageSkeleton from '../AddRecipePage/AddRecipePageSkeleton/AddRecipePageSkeleton';
import { fetchRecipeById } from '../../services/recipesApi';
import { useAuthStore } from '../../store/authStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import type { RecipeDetails } from '../../types/recipe';
import css from '../AddRecipePage/AddRecipePage.module.css';

type LoadResult =
  | { recipeId: string; status: 'success'; recipe: RecipeDetails }
  | { recipeId: string; status: 'not-found' }
  | { recipeId: string; status: 'error' };

// Private route /recipe/:recipeId/edit — only the author may open it
export default function EditRecipePage() {
  const { recipeId = '' } = useParams();
  const userId = useAuthStore((state) => state.user?.id);
  const [result, setResult] = useState<LoadResult | null>(null);

  usePageMeta({ title: 'Edit recipe', noIndex: true });

  useEffect(() => {
    const controller = new AbortController();

    fetchRecipeById(recipeId, controller.signal)
      .then((recipe) => setResult({ recipeId, status: 'success', recipe }))
      .catch((error: unknown) => {
        if (isCancel(error)) return;
        const status = isAxiosError(error) ? error.response?.status : undefined;
        // BE-11: 404 = no such recipe, 400 = invalid id
        setResult({
          recipeId,
          status: status === 404 || status === 400 ? 'not-found' : 'error',
        });
      });

    return () => controller.abort();
  }, [recipeId]);

  // No result yet, or a result for the previous recipe: still loading
  if (!result || result.recipeId !== recipeId) return <AddRecipePageSkeleton />;

  if (result.status === 'not-found') return <NotFoundPage />;

  if (result.status === 'error') {
    return (
      <p className={css.error}>
        Failed to load the recipe. Please try again later.
      </p>
    );
  }

  // Only the author can edit; anyone else is sent to the recipe itself
  if (result.recipe.owner.id !== userId) {
    return <Navigate to={`/recipe/${recipeId}`} replace />;
  }

  return (
    <section className={css.addRecipePage}>
      <PathInfo currentPage='Edit recipe' />
      <div className={css.heading}>
        <MainTitle as='h1'>Edit recipe</MainTitle>
        <Subtitle>
          Update your recipe — change the details or the photo and save your
          gastronomic masterpiece.
        </Subtitle>
      </div>
      <RecipeForm recipe={result.recipe} />
    </section>
  );
}
