import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { isCancel } from 'axios';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { useCategoriesStore } from '../../store/categoriesStore';
import { fetchRecipes } from '../../services/recipesApi';
import type { RecipeFiltersValue, RecipesResponse } from '../../types/recipe';
import EmptyState from '../EmptyState/EmptyState';
import Icon from '../Icon/Icon';
import { notify } from '../Notification/notify';
import Pagination from '../Pagination/Pagination';
import RecipeFilters from '../RecipeFilters/RecipeFilters';
import RecipeList from '../RecipeList/RecipeList';
import RecipesSkeleton from './RecipesSkeleton/RecipesSkeleton';
import { MEDIA } from '../../constants/breakpoints';
import css from './Recipes.module.css';

interface RecipesProps {
  // null means "All categories" (no category filter)
  categoryId: string | null;
  onBack: () => void;
}

interface RecipesState {
  categoryId: string | null;
  page: number;
  filters: RecipeFiltersValue;
}

type LoadResult =
  | { key: string; status: 'success'; data: RecipesResponse }
  | { key: string; status: 'error' };

const EMPTY_FILTERS: RecipeFiltersValue = { ingredient: null, area: null };
const LOAD_ERROR = 'Failed to load recipes. Please try again later.';

const ALL_CATEGORIES_DESCRIPTION =
  'Explore recipes from every category: hearty mains, light starters, comforting soups and sweet treats, all shared by home cooks from around the world.';

// Cards per page as in the design: 12 from tablet, 8 on mobile.
// Taken once when the list opens.
const getPageLimit = () =>
  window.matchMedia(MEDIA.TABLET_UP).matches ? 12 : 8;

export default function Recipes({ categoryId, onBack }: RecipesProps) {
  const category = useCategoriesStore((state) =>
    state.categories.find(({ id }) => id === categoryId),
  );
  const loadCategories = useCategoriesStore((state) => state.loadCategories);

  const [limit] = useState(getPageLimit);
  const [query, setQuery] = useState<RecipesState>({
    categoryId,
    page: 1,
    filters: EMPTY_FILTERS,
  });
  const [result, setResult] = useState<LoadResult | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const location = useLocation();

  // Opened from a recipe page (category tag): scroll to the recipes block.
  // On that path the list itself must not auto-scroll too (avoid a double jump).
  const openedFromRecipe = Boolean(
    (location.state as { scrollToRecipes?: boolean } | null)?.scrollToRecipes,
  );
  const [initialScrollDone, setInitialScrollDone] = useState(openedFromRecipe);

  const markInitialScroll = useCallback(() => {
    setInitialScrollDone(true);
  }, []);

  useEffect(() => {
    if (openedFromRecipe) {
      sectionRef.current?.scrollIntoView({
        block: 'start',
        behavior: 'smooth',
      });
    }
  }, [openedFromRecipe]);

  if (query.categoryId !== categoryId) {
    setQuery({ categoryId, page: 1, filters: EMPTY_FILTERS });
  }
  const { page, filters } =
    query.categoryId === categoryId
      ? query
      : { page: 1, filters: EMPTY_FILTERS };
  const { ingredient, area } = filters;
  const key = JSON.stringify([categoryId, ingredient, area, page, limit]);

  // The page can be opened by a direct link (?category=<id>), so the
  // categories may not be loaded yet — the title needs the category name.
  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    // Cancels the request if the query changes or the user leaves
    const controller = new AbortController();

    fetchRecipes(
      { category: categoryId, ingredient, area, page, limit },
      controller.signal,
    )
      .then((data) => setResult({ key, status: 'success', data }))
      .catch((error: unknown) => {
        if (isCancel(error)) return;
        notify.error(LOAD_ERROR);
        setResult({ key, status: 'error' });
      });

    return () => controller.abort();
  }, [key, categoryId, ingredient, area, page, limit]);

  const handlePageChange = (nextPage: number) => {
    setQuery({ categoryId, page: nextPage, filters });
    listRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  const title = categoryId === null ? 'All categories' : (category?.name ?? '');

  const description =
    categoryId === null
      ? ALL_CATEGORIES_DESCRIPTION
      : (category?.description ?? '');
  // No result yet, or a result for the previous query: still loading
  const isLoading = !result || result.key !== key;

  let content;
  if (isLoading) {
    content = <RecipesSkeleton />;
  } else if (result.status === 'error') {
    content = <p className={css.error}>{LOAD_ERROR}</p>;
  } else if (result.data.data.length === 0) {
    content = (
      <EmptyState>No recipes found. Try changing the filters.</EmptyState>
    );
  } else {
    content = (
      <>
        <RecipeList
          recipes={result.data.data}
          autoScroll={!initialScrollDone}
          onAutoScroll={markInitialScroll}
        />
        <div className={css.pagination}>
          <Pagination
            page={page}
            totalPages={result.data.totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </>
    );
  }

  return (
    <section
      ref={sectionRef}
      className={css.recipes}
      aria-label={title || 'Recipes'}
    >
      <div className='container'>
        <button type='button' className={css.back} onClick={onBack}>
          <Icon name='arrow-left' size={16} />
          Back
        </button>

        {isLoading ? (
          <SkeletonTheme baseColor='#e8e8e8' highlightColor='#f4f4f4'>
            <Skeleton containerClassName={css.titleSkeleton} />
            <Skeleton count={2} containerClassName={css.textSkeleton} />
          </SkeletonTheme>
        ) : (
          <>
            <h2 className={`text-h2 ${css.title}`}>{title}</h2>
            {description && (
              <p className={`text-body ${css.text}`}>{description}</p>
            )}
          </>
        )}

        <div className={css.layout}>
          <div className={css.filters}>
            <RecipeFilters
              value={filters}
              onChange={(next) =>
                setQuery({ categoryId, page: 1, filters: next })
              }
            />
          </div>

          <div className={css.results} ref={listRef}>
            {content}
          </div>
        </div>
      </div>
    </section>
  );
}
