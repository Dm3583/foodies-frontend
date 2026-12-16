import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { isAxiosError, isCancel } from 'axios';
import Loader from '../../components/Loader/Loader';
import PathInfo from '../../components/PathInfo/PathInfo';
import PopularRecipes from '../../components/PopularRecipes/PopularRecipes';
import RecipeInfo from '../../components/RecipeInfo/RecipeInfo';
import NotFoundPage from '../NotFoundPage/NotFoundPage';
import { fetchRecipeById } from '../../services/recipesApi';
import { usePageMeta } from '../../hooks/usePageMeta';
import { buildRecipeJsonLd } from './recipeJsonLd';
import type { RecipeDetails } from '../../types/recipe';
import css from './RecipePage.module.css';

type LoadResult =
  | { recipeId: string; status: 'success'; recipe: RecipeDetails }
  | { recipeId: string; status: 'not-found' }
  | { recipeId: string; status: 'error' };

// Public route /recipe/:recipeId
export default function RecipePage() {
  const { recipeId = '' } = useParams();
  const [result, setResult] = useState<LoadResult | null>(null);

  useEffect(() => {
    // Cancels the request if the user leaves or opens another recipe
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

  const current = result?.recipeId === recipeId ? result : null;
  const recipe = current?.status === 'success' ? current.recipe : null;

  usePageMeta(
    recipe
      ? {
          title: recipe.title,
          description:
            recipe.description ||
            `${recipe.title}: a ${recipe.area.name} ${recipe.category.name.toLowerCase()} recipe by ${recipe.owner.name} on Foodies.`,
          image: recipe.thumb,
          imageAlt: recipe.title,
          type: 'article',
          jsonLd: buildRecipeJsonLd(recipe),
        }
      : current
        ? {
            title:
              current.status === 'not-found' ? 'Recipe not found' : 'Recipe',
            noIndex: true,
          }
        : { title: 'Recipe' },
  );

  // No result yet, or a result for the previous recipe: still loading
  if (!result || result.recipeId !== recipeId) return <Loader />;

  if (result.status === 'not-found') return <NotFoundPage />;

  if (result.status === 'error') {
    return (
      <p className={css.error}>
        Failed to load the recipe. Please try again later.
      </p>
    );
  }

  return (
    <section className={css.recipePage}>
      <PathInfo currentPage={result.recipe.title} />
      <RecipeInfo recipe={result.recipe} />
      <PopularRecipes />
    </section>
  );
}
