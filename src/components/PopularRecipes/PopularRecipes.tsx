import { useEffect, useState } from 'react';
import { isCancel } from 'axios';
import { fetchPopularRecipes } from '../../services/recipesApi';
import { getErrorMessage } from '../../services/getErrorMessage';
import type { RecipeCardData } from '../../types/recipe';
import { useAuthStore } from '../../store/authStore';
import MainTitle from '../MainTitle/MainTitle';
import RecipeCard from '../RecipeCard/RecipeCard';
import Loader from '../Loader/Loader';
import EmptyState from '../EmptyState/EmptyState';
import Button from '../Button/Button';
import css from './PopularRecipes.module.css';

const POPULAR_LIMIT = 4;

export default function PopularRecipes() {
  const [recipes, setRecipes] = useState<RecipeCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);

  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  useEffect(() => {
    const controller = new AbortController();

    const loadRecipes = async () => {
      try {
        const data = await fetchPopularRecipes(
          POPULAR_LIMIT,
          controller.signal,
        );

        if (controller.signal.aborted) return;

        setRecipes(data.slice(0, POPULAR_LIMIT));
        setError(null);
      } catch (error) {
        if (isCancel(error) || controller.signal.aborted) return;

        setError(
          getErrorMessage(
            error,
            'Failed to load popular recipes. Please try again.',
          ),
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadRecipes();

    return () => controller.abort();
  }, [revision]);

  const reload = () => {
    setIsLoading(true);
    setError(null);
    setRevision((previous) => previous + 1);
  };

  return (
    <section
      className={css.popularRecipes}
      aria-labelledby='popular-recipes-title'
    >
      <MainTitle as='h2' id='popular-recipes-title' className={css.title}>
        Popular Recipes
      </MainTitle>

      {isLoading ? (
        <Loader label='Loading popular recipes' />
      ) : error ? (
        <div className={css.messageWrapper}>
          <p className={css.error} role='alert'>
            {error}
          </p>

          <Button variant='outline' onClick={reload}>
            Try again
          </Button>
        </div>
      ) : recipes.length === 0 ? (
        <EmptyState>No popular recipes available yet.</EmptyState>
      ) : (
        <ul className={css.list}>
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <RecipeCard
                recipe={recipe}
                isFavorite={false}
                isFavoritePending={isLoggedIn}
                // TODO: connect favorites logic after FE-27 merge.
                onFavoriteClick={() => {}}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
